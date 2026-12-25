# AnimalPlanet – framsteg

Uppdateras efter varje avslutad fas. Senaste fasen överst.

## Nuläge

- **MVP:n är klar.** Alla tio faser är mergade till `main`
- **Björnrasen är byggd i fem steg** (lagning, vakttorn, smedja, kastbana
  med distansenhet, palissad och port), se sist i
  `implementation-plan.md`. Användaren har sett skärmdumpar efter varje
  steg. Alla fem är mergade (pull request 18, 19, 21, 22 och 23;
  byggmenyns flikar i pull request 20)
- **Ändring 2026-11-18:** multiplayer, prestandafasen: ett
  simuleringssteg med 400 enheter tar mellan en tredjedel och två
  tredjedelar av tiden förut, och det längsta steget i värsta fallet 14
  ms i stället för 232. Inget syns på skärmen. Se "Efter MVP:n". Om den
  senaste ändringen är mergad står i GitHub; den här raden säger det
  inte, eftersom den skrivs innan det är avgjort
- **Ändring 2026-12-24:** fas F1, försvarsfasens första del:
  uppgraderingarna Stenmur och Stentorn i Smedjan. Palissad och Port får
  dubbelt liv och 2 i rustning, Vakttornet 800 liv, 12 i skada och 7 i
  räckvidd, och alla tre ritas i sten. Mergad (pull request 32)
- **Ändring 2026-12-24:** fas F2, försvarsfasens andra del:
  byggnaderna Örtstuga (läker egna enheter inom 4 rutor med 2 liv per
  sekund) och Bytesbod (byter 100 trä mot 50 mat och tvärtom).
  Försvarsfasen är därmed klar. Mergad (pull request 33)
- **Ändring 2026-12-24:** fas R1a, tigrarna går att spela:
  klanen Glödklorna med tre enheter (Strövare, Glödklo, Gnistkastare)
  och tretton byggnader, och val av egen klan och motståndare på
  startskärmen. Mergad (pull request 34). Användaren godkände de
  bärnstensfärgade taken ("Ja på allt, merga och kör R1b")
- **Ändring 2026-12-24:** fas R1b, balansen mellan tigrar och
  björnar. Ett värde ändrat: Gnistkastaren har 50 liv i stället för 45.
  Tigrarna vann 42–50 % på de fyra banorna över 48 matcher var. Mergad
  (pull request 35)
- **Önskemål från användaren 2026-12-24:** "Olika raser bör ha olika
  styrkor. En ras kan vara bättre på att skaffa förnödenheter, en är
  bättre på försvar etc". Förslaget "Rasernas styrkor" (GDD:t avsnitt 5
  och sist i `implementation-plan.md`) **godkändes 2026-12-25** med "Ja
  på allt": björnar bäst på försvar, tigrar på anfall, apor på
  förnödenheter, vargar på räder. Godkänd ordning: S1, R2, aporna,
  vargarna
- **Ändring 2026-12-25:** fas S1, björnarnas försvar:
  Vakttornet gör 10 i skada (9) och 14 som Stentorn (12), Örtstugan
  läker 3 liv per sekund (2). Tigrarnas torn och hydda har kvar de gamla
  värdena. Tigrarna vann 42–50 % på de fyra banorna över 48 matcher
  var (45 % av alla; 48 % före fasen). Mergad (pull request 36)
- **Ändring 2026-12-25:** fas R2, tigrarnas bakhåll: en tiger
  intill skog syns för fienden först på 3 rutors håll och kan inte
  angripas till dess; den som slår eller kastar syns i 3 sekunder.
  Gäller också mot datorspelaren. Tigrarna vinner 42–54 % på de fyra
  banorna över 48 matcher var (47 % av alla). Se "Efter MVP:n". Om den
  är mergad står i GitHub
- **Mergat 2026-12-25:** fas R2 (pull request 37), på användarens "Ja
  hör det"
- **Godkänt av användaren 2026-12-25** ("Ja"): förslaget för aporna
  med namn och värden (sist under "Rasernas styrkor" i
  `implementation-plan.md`)
- **Senaste ändring (2026-12-25):** fas R4a, aporna går att spela:
  klanen Lianbrödraskapet med tre enheter (Plockare, Stavbroder,
  Slungare) och tretton byggnader, och tre klaner på startskärmen.
  **Balansen är inte mätt.** Se "Efter MVP:n". Om den är mergad står i
  GitHub
- **Nästa fas enligt den godkända ordningen:** R4b, balansen mellan
  apor och björnar och mellan apor och tigrar (40–60 % på varje bana);
  därefter vargarna (R3). Inte påbörjad
- **Godkänt av användaren 2026-12-24** ("Kör som rekommenderas"):
  tigrarnas namn; motsvarigheter till Örtstuga och Bytesbod med samma
  värden; samma fem uppgraderingar; björnarnas former i tigrarnas
  färger; och uppdelningen av R1 i R1a (går att spela) och R1b (balans)
- **Godkänt av användaren 2026-12-24** ("Ja på allt, merga och kör
  försvarsfasen"): Stenmur och Stentorn som uppgraderingar i Smedjan
  utan ny resurs, med tabellens värden; de nya byggnaderna Örtstuga
  (läker egna enheter inom 4 rutor med 2 liv per sekund) och Bytesbod
  (byter trä och mat 2 mot 1); och försvarsfasen före tigrarna. **Min
  uppdelning:** fasen är delad i F1 (de två uppgraderingarna, den här)
  och F2 (de två byggnaderna), var sin pull request
- **Mergat 2026-12-24:** fas R0, rasbegreppet (pull request 31): varje
  sida har en ras, och start, vinstregel, datorspelare och bildladdning
  går efter den. Bara björnar finns, och inget syns på skärmen
- **Mergat 2026-12-24:** fas B1, fyra banor (Granheden, Vindstäppen,
  Bärnstensdjungeln, Dimsjöarna) med val på startskärmen, och en ny
  karta varje match (pull request 30). Användaren godkände de ändrade
  värdena för Vindstäppen och Dimsjöarna ("Ja på allt, merga och kör
  R0")
- **Önskemål från användaren 2026-12-24**, som svar på vad "etc"
  avser: "Fler byggnader, uppgradera pallisad till sten etc. Bättre
  vakttorn osv". Förslaget (Stenmur, Stentorn, Örtstuga, Bytesbod) är
  godkänt, se ovan; F1 är byggd, F2 inte påbörjad
- **Godkänt av användaren 2026-12-24** ("Ja på allt, börja med
  banorna"): förslaget sist i `implementation-plan.md`. Fyra banor och
  ny karta varje match (B1), rasbegreppet (R0), tigrarna som nästa ras
  med förslagets startvärden (R1–R2), i den ordningen och före fas M3.
  **Min tolkning** av två svar: frågan om tigrarnas byggnader var ett
  antingen–eller, och "ja" läser jag som min rekommendation, björnarnas
  former i tigrarnas färger och med tigrarnas sigill till att börja
  med. Frågan vad "etc" avser besvarades senare samma dag, se ovan
- **Ordningen därefter**, som godkänd 2026-12-25: aporna (R4) före
  vargarna (R3), sedan B2, alla före fas M3. R2 (tigrarnas bakhåll) är
  byggd
- **Mergat 2026-11-18:** prestandafasen (pull request 29), med CI i
  Playwrights avbild
- **Multiplayer:** planen sist i `implementation-plan.md` är godkänd av
  användaren (2026-11-17, "Ja på allt"). Fas M0, M1 och M2 är mergade
  (pull request 26, 27 och 28) och prestandafasen byggd; M3–M5 är inte
  påbörjade. Förbindelsen (Supabase Realtime eller PeerJS) väljs efter
  att båda har prövats, i fas M3
- **Beställt av användaren 2026-11-17:** prestandafasen före mätningen
  ("Merge och 2 enligt rekommendation": merga pull request 28, och av de
  två vägarna vidare den jag rekommenderade, prestandan nu)
- **Godkänt av användaren 2026-11-18** ("1 enligt rekommendation, 2 ja,
  3 ja"): CI kör i Playwrights färdiga avbild; pull request 29 mergas
  när CI är grönt; och det är i sin ordning att en match av tolv mellan
  två Medel tar 26 minuter. Om fas M3 svarade användaren "låt mig
  kontrollera hur vi skall göra": frågorna om körtidsberoenden,
  Supabase-projekt och prövning på riktiga enheter är obesvarade
- **Godkänt av användaren 2026-11-17:** balanstestets gräns 10–25
  minuter för en match mellan två datorspelare ("Ja på alla")
- **Väntar på användaren:** mätning med `?stress=400` på telefon och
  Raspberry Pi, som avgör om prestandafasen räcker eller om P5–P7 behövs.
  Inför fas M3: godkännande av två nya körtidsberoenden
  (`@supabase/realtime-js` och `peerjs`), besked om Supabase-projekt, och
  att pröva båda förbindelserna från två riktiga enheter
- **Godkänt av användaren 2026-11-16:** datorspelaren har 10 Samlare
  tills vidare ("Ja på allt"); den tredje fliken "Armé" i byggmenyn ("Ja
  på alla."); Ramkastarens pris 45 mat och 25 trä och 1,4 s mellan
  kasten ("1 ja"); svårighetsgradernas värden ("Ja på båda", på frågorna
  om att merga pull request 24 och om att godkänna nivåernas värden
  eller speltesta först; min tolkning är att värdena är godkända)
- **Fortfarande förslag:** värdena i steg 3 (Smedjan), fem värden i steg
  4 och värdena i steg 5 (palissad och port)
- **Mergat:** balansen mot datorspelaren och de tre svårighetsgraderna
  (pull request 24)
- **Står på tur:** fas M3 (förbindelse och lobby), när användaren har
  svarat på frågorna ovan
- **Klart och mergat:** figurerna (björnkrigare, björnarbetare,
  tigerkrigare; björnkastaren kom med steg 4), björnarnas byggnader, att byggnaderna ritas i spelet,
  befolkningssystemet med bostaden Ide (pull request 14), Odlingen (pull
  request 14), Fiskehyttan (pull request 15), Idets hus (pull request
  16), miljöns bilder med rätt last i korgen och rättvis start, och
  befolkningstaket 200 (pull request 17). Båda ekonomibyggnadernas värden
  är godkända av användaren (2026-11-14)
- **Inte gjort:** Tigrarna finns inte som ras i spelet. Gräset är
  fortfarande en enfärgad romb med rutnät; allt annat på kartan ritas
  med bilder
- **Beslutat men inte påbörjat:** skarp rendering i skärmens verkliga
  upplösning. Den står som egen punkt sist i `implementation-plan.md`
- **Mäta på telefon:** `?debug=1` visar bilder per sekund och tiden för
  ett simuleringssteg. `?stress=400` startar en match med 200 extra
  enheter på varje sida, utan datorspelare, som samlar;
  `&stressmode=still` låter dem stå och `&stressmode=fight` låter dem
  slåss
- **Publicering:** https://boulwen90-afk.github.io/animalplanet/ uppdateras
  vid varje merge till `main`. Att sidan visar spelet är inte kontrollerat
  från Claudes session, som inte når github.io

## Fasstatus

| Fas | Innehåll | Status | PR |
|---|---|---|---|
| 0 | Planeringsdokument | Godkänd 2026-11-12 | – |
| 1 | Projektuppsättning, deploy, scrollbar karta | Mergad och publicerad | [#1](https://github.com/boulwen90-afk/animalplanet/pull/1) |
| 2 | Simuleringskärna och terräng | Mergad | [#2](https://github.com/boulwen90-afk/animalplanet/pull/2) |
| 3 | Enheter, markering, förflyttning | Mergad | [#3](https://github.com/boulwen90-afk/animalplanet/pull/3) |
| 4 | Resurser och insamling | Mergad | [#4](https://github.com/boulwen90-afk/animalplanet/pull/4) |
| 5 | Träna arbetare | Mergad | [#5](https://github.com/boulwen90-afk/animalplanet/pull/5) |
| 6 | Bygga Visthus och Krigshall | Mergad | [#6](https://github.com/boulwen90-afk/animalplanet/pull/6) |
| 7 | Soldater, strid, kapitulation, vinst och förlust | Mergad | [#7](https://github.com/boulwen90-afk/animalplanet/pull/7) |
| 8 | Krigsdimma | Mergad | [#8](https://github.com/boulwen90-afk/animalplanet/pull/8) |
| 9 | AI-motståndare | Mergad | [#9](https://github.com/boulwen90-afk/animalplanet/pull/9) |
| 10 | Pekstyrning, balans, MVP-avstämning | Klar | [#10](https://github.com/boulwen90-afk/animalplanet/pull/10) |

## Fasloggar

<!--
Mall – kopiera för varje avslutad fas:

### Fas N – namn (ÅÅÅÅ-MM-DD)
**PR:** länk
**Skärmdump:** docs/screenshots/fas-N.png

**Avstämning mot planen**
| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. … | Klar / Avviker / Saknas | |

**Saknas eller avviker**
- …

**Testresultat**
- Vitest: X av X
- Playwright: X av X
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- …
-->

### Fas 10 – Pekstyrning, balans och MVP-avstämning (2026-11-13)

**PR:** https://github.com/boulwen90-afk/animalplanet/pull/10

**Skärmdumpar:** `docs/screenshots/fas-10-startskarm.png` (startskärmen på
dator), `fas-10-hallring.png` (ringen under ett finger som legat still i
300 ms), `fas-10-pekdragruta.png` (dragruta med finger),
`fas-10-hud-knappar.png` (knapparna "Bas" och "Avmarkera"),
`fas-10-mobil-startskarm.png`, `fas-10-mobil-storide.png` (Storidens panel
med kö på en 390 px bred skärm) och `fas-10-mobil-bygge.png` (byggplacering
med finger)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Pekstyrning enligt GDD avsnitt 4: tryck för markering och order, håll + dra för dragruta, knappen "Avmarkera". HUD-knappar minst 44×44 px | Klar | Även byggplacering med finger, som GDD:t inte beskriver |
| 2. Startskärm med titel, kort kontrollbeskrivning och "Starta" | Klar | Matchen står still bakom den |
| 3. Tangenten H / knapp för att hoppa till egen bas | Klar | Både tangent och knappen "Bas" |
| 4. Balanspass: enbart ändringar i `src/data/` | Klar | En ändring: motståndarens andel arbetare på trä, från 0,5 till 0,375 |
| 5. Avstämning av hela MVP:n mot GDD:t | Klar | Se "MVP-avstämning" nedan |

| Test i planen | Resultat |
|---|---|
| Playwright med pekemulering: tryck markerar | Godkänt |
| Playwright med pekemulering: tryck på mark flyttar | Godkänt |
| Playwright med pekemulering: håll + dra markerar flera | Godkänt |
| Playwright med pekemulering: ett finger panorerar | Godkänt (fas 1-testet och ett nytt) |
| Playwright: hela flödet startskärm → match → slutskärm → "Spela igen" | Godkänt |
| Vitest: AI mot AI ger matchlängd inom 10–20 min | Godkänt för frön 1–3 (19,1, 14,2 och 17,2 min) |
| Vitest: 6 Ramkrigare vid basen slår tillbaka första vågen | Godkänt för frön 1–3 (högst en försvarare kapitulerar, Storiden förlorar högst 10 liv) |
| Avstämningslistan finns i `progress.md` | Klar |
| Skärmdumpar, dator och mobil | Klara |

Utöver planen testas även: tryck på träd ger insamlingsorder och tryck på
fiende ger anfallsorder, att ett finger på en knapp aldrig flyttar kameran,
byggplacering och "Avbryt" med finger, att startskärm, knappar och paneler
ryms på en 390×844-skärm, att en order syns på enheten inom 100 ms, att
motståndaren själv har 6 Ramkrigare när första vågen får gå, och att den
inte samlar trä på hög.

**Balanspasset i siffror** (frön 1–6, mätt innan testerna skrevs)

| | Före (träandel 0,5) | Efter (träandel 0,375) |
|---|---|---|
| AI mot AI, matchlängd | 11,1–17,5 min | 14,2–19,1 min |
| Motståndarens trä efter 10 min | 1130–1230 | 590–740 |
| Motståndarens Ramkrigare efter 4 min | 7–9 | 8–9 |
| Motståndarens Ramkrigare efter 10 min | 9–15 | 13–19 |
| 6 Ramkrigare mot första vågen | Vinner på alla frön | Vinner på alla frön |
| 4 Ramkrigare mot första vågen | Förlorar på 3 av 6 frön | Inte mätt |
| Spelare som inte gör något | Förlorar efter 5,3 min | Förlorar efter 5,3 min |

Träandel 0,3 och 0,25 provades också. Då får motståndaren ont om trä, och
med 0,3 tog en match över 20 minuter. Vågornas tider och storlekar, och
alla enhets- och byggnadssiffror, är oförändrade: båda målen i planen var
redan uppfyllda.

**Saknas eller avviker**
- **Matchlängden mot en människa är inte mätt.** Målet 10–20 min är
  kontrollerat för dator mot dator. En spelare som inte försvarar sig
  förlorar efter drygt 5 minuter, när första vågen river Storiden.
- **Första vågen kräver att spelaren håller ungefär två tredjedelar av
  motståndarens takt.** Motståndaren har 5 Ramkrigare efter 3 minuter och
  8–9 efter 4. Vågen når basen efter cirka 4,5 minuter. Om det är lagom för
  en ny spelare går bara att avgöra genom speltest.
- **Motståndaren har fortfarande ett träöverskott**, ungefär hälften så
  stort som förut.
- **Byggplacering med finger står inte i GDD:t.** Konturen börjar mitt i
  bilden; ett tryck flyttar den och ett tryck på den bygger.
- **Knappen "Avmarkera" heter "Avbryt" medan en byggnad placeras** och
  avbryter då bara placeringen.
- **Det går inte att lägga till enheter i en markering med finger.**
  Shift-klick har ingen motsvarighet på pekskärm.
- **Bara ett finger följs.** Ett andra finger gör ingenting. Zoom ingår
  inte i MVP:n.
- **Hålltiden på 300 ms räknas i spelets tid.** På en enhet som ritar färre
  än 10 bilder per sekund blir den längre i verklig tid.
- **Pekstyrningen är bara provad med emulerat finger i Chromium**, inte på
  en riktig telefon eller surfplatta.
- **På en telefon i stående läge täcker panelerna ungefär en femtedel av
  skärmen** när Storiden är markerad (se `fas-10-mobil-storide.png`).
- **"Spela igen" hoppar över startskärmen**, via webbläsarens
  sessionslagring. Laddas sidan om för hand visas startskärmen igen.
- **Ny URL-parameter `?start=0`** för tester, utöver planen. Alla äldre
  webbläsartester använder den.
- **Standardfröet är kvar på 1.** Fas 2 lämnade frågan öppen till
  balansfasen. Kartan har en stor skog i mitten, och dator mot dator tar
  där 19,1 minuter, nära den övre gränsen.
- **Fas 1-testet för fingerpanorering ändrades.** Det väntade mellan
  nedsättning och första rörelse. Nu när ett finger som ligger still blir
  en dragruta kunde testet falla på en hårt belastad maskin.
- **Ett fas 8-test trycker nu på "Starta"** innan det tar sina bilder,
  eftersom det öppnar spelet utan testläge.

**Testresultat**
- Vitest: 397 av 397
- Playwright: 88 av 88, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- **Ett test hittade ett verkligt fel:** ett finger på "Avmarkera" flyttade
  kameran. Grundorsaken var ordningen mellan scenerna. Gränssnittet fick
  trycket först och tog bort knappen. När spelscenen sedan frågade om
  trycket låg på gränssnittet var svaret nej. Samma fel fanns för "Starta"
  och för musklick. Lösningen är att gränssnittet stoppar tryck det agerar
  på, inte att knappens yta räknas som gränssnitt i efterhand.
- Balansmålen var uppfyllda redan före passet. Det visade sig först när de
  mättes; utan mätningen hade vågorna sannolikt ändrats i onödan.
- Vitest visar inte `console.log` från godkända tester. Mätskript skriver
  till en fil i stället.
- Arbetsprocessen startades om flera gånger under fasen. Ocommittat arbete
  överlevde, men en lokal commit tidigt i fasen är en billig försäkring.

### Fas 9 – AI-motståndare (2026-11-13)

**Skärmdumpar:** `docs/screenshots/fas-9-anfallsvag.png` (första vågen når
spelarens bas efter 4,5 minuter), `docs/screenshots/fas-9-motstandarens-bas.png`
(motståndarens bas efter 3 minuter, sedd utan dimma: Krigshall, Visthus,
arbetare som samlar och sex soldater)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. AI i `src/sim/ai/` som bara agerar via samma kommandon som spelaren och betalar samma kostnader | Klar | |
| 2. Beteende enligt GDD avsnitt 10: arbetare till 8, Krigshall, Visthus, kontinuerlig soldatträning, anfallsvågor, basförsvar | Klar | |
| 3. Vågornas storlek och tidpunkter i `src/data/ai.ts` | Klar | Med tidsfönster per våg |
| 4. AI:n fattar beslut en gång per sekund, inte varje steg | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: efter 3 min har AI:n minst 6 Samlare och en Krigshall | Godkänt för 3 frön (den har 8 Samlare och även ett Visthus) |
| Vitest: första vågen skickas inom tidsfönstret i datafilen | Godkänt för 3 frön (går vid 4:00) |
| Vitest: AI:ns lager blir aldrig negativt | Godkänt (kontrolleras varje steg i 6 minuter) |
| Vitest: mot en spelare som inte gör något vinner AI:n inom 15 min | Godkänt för 3 frön (vinner efter drygt 5 minuter) |
| Vitest: AI mot AI med samma frö ger samma vinnare och samma slutsteg två körningar i rad | Godkänt (hela sluttillståndet är identiskt) |
| Playwright: spelet startar med AI utan konsolfel och AI:n har fler Samlare efter 2 min | Godkänt |
| Skärmdump av en AI-våg som anfaller | Klar |

Utöver planen testas även: att den slutar vid 8 arbetare, håller dem
sysselsatta på både mat och trä, betalar för det den tränar, aldrig går över
befolkningstaket, lämnar en personstyrd sida i fred, inte hindras av dimman,
försvarar basen, får sin Krigshall färdig även om byggaren försvinner, att
`?ai=0` ger en stillastående motståndare, och att motståndaren är dold i
dimman för spelaren.

**Saknas eller avviker**
- **Mot en spelare som inte försvarar sig är matchen över på drygt 5
  minuter.** Balansen justeras i fas 10; GDD:ts mål är 10–20 minuter.
- **AI:n samlar mer trä än den använder.** Efter 5 minuter har den över
  500 trä men ont om mat. Det justeras i fas 10.
- **Soldater i en våg bryr sig bara om fiendens soldater och huvudbyggnad.**
  De går förbi arbetare och andra byggnader.
- **AI:n bygger bara en Krigshall och ett Visthus**, och expanderar inte.
- **AI:ns arbetare flyr inte** när basen anfalls, och bara soldater som är
  hemma försvarar.
- **Den har ett tak på 20 soldater.** Det står inte i GDD:t.
- **Vågorna har ett tidsfönster.** GDD:t nämner bara en tidigaste tid.
- **Ny URL-parameter `?ai=0`** för tester, utöver planen.
- **Fem äldre webbläsartester körs nu med `?ai=0`.** De skrevs för en
  stillastående motståndare och prövar annat än AI:n.
- **AI-testerna tar runt 35 sekunder**, eftersom de spelar hela matcher.
  Övriga enhetstester tar ett par sekunder.

**Testresultat**
- Vitest: 371 av 371
- Playwright: 76 av 76, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Innan testerna skrevs kördes hela matcher med utskrift var 30:e sekund,
  för att se vad AI:n faktiskt gjorde. Det visade träöverskottet direkt.
- Ett test tittade på vågen vid en tidpunkt då AI:n redan hade vunnit
  matchen. Tester som stegar fram långt måste räkna med att matchen kan vara
  slut.

### Fas 8 – Krigsdimma (2026-11-13)

**Skärmdumpar:** `docs/screenshots/fas-8-tre-lagen.png` (alla tre lägen:
full sikt vid basen och spejaren, nedtonad mark där spejaren har gått, svart
där ingen har varit), `docs/screenshots/fas-8-start.png` (vid start)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Synlighetsrutnät per spelare: outforskad, utforskad, synlig | Klar | |
| 2. Uppdatering från alla egna enheters och byggnaders synfält | Klar | Varje steg. Byggen under uppförande ser 2 rutor |
| 3. Rendering: svart, nedtonad terräng respektive full sikt; fiendens enheter och byggnader döljs utanför synliga rutor | Klar | |
| 4. Byggplacering kräver utforskade rutor; order mot ett mål som försvinner ur sikte avbryts | Klar | Kravet som saknades i fas 6 är nu uppfyllt |
| 5. `?fog=0` i testläge stänger av dimman | Klar | Utan `?test=1` har parametern ingen verkan |

| Test i planen | Resultat |
|---|---|
| Vitest: en enhet med synfält 6 gör rätt rutor synliga | Godkänt (alla 900 rutor på testkartan kontrolleras) |
| Vitest: när den går vidare blir rutorna utforskade, inte outforskade | Godkänt |
| Vitest: en fiende utanför synfältet finns inte i spelarens synliga entiteter | Godkänt |
| Vitest: byggplacering på outforskad ruta nekas | Godkänt, även delvis outforskad plats |
| Playwright: vid start är fiendens bas inte synlig enligt `getState()` | Godkänt |
| Playwright: efter att en enhet gått dit är den det | Godkänt |
| Skärmdump som visar alla tre dimlägen | Klar |

Utöver planen testas även: byggnaders synfält, att terräng inte skymmer, att
sidorna inte delar sikt, att kapitulerade enheter inte ser, att en anfallare
ger upp när målet försvinner i dimman, att en dold fiende inte går att
markera och att en markerad fiende avmarkeras när den försvinner, samt att
`?fog=0` saknar verkan utanför testläge (genom att jämföra bilder).

**Saknas eller avviker**
- **Utforskad mark visar kartan som den är nu**, inte som den såg ut när
  spelaren var där. Ett träd som fienden har huggit ned försvinner alltså
  från spelarens bild även om ingen ser det.
- **Enheter hittar vägen genom outforskad mark.** Vägsökningen känner hela
  kartan, så en enhet som skickas in i det svarta går runt hinder spelaren
  aldrig har sett.
- **Träd i dimmans kant ritas delvis nedtonade.** Dimman ligger per ruta,
  och ett träd är högre än sin ruta.
- **Utforskad mark har ett mörkare rutnät.** Dimrutorna överlappar en
  pixel för att täta skarvarna, och där två halvgenomskinliga rutor möts
  blir det mörkare.
- **Fiendens byggnader glöms så fort de är ur sikte.** Det följer GDD:t.
- **Byggen under uppförande ser 2 rutor.** GDD:t anger bara synfält för
  färdiga byggnader.
- **Inga äldre tester behövde `?fog=0`.** Planen räknade med det; de gick
  igenom med dimman på.
- **AI:n ska enligt GDD:t inte påverkas av dimman.** Det hanteras i fas 9;
  i nuläget gäller dimman lika för båda sidor.

**Testresultat**
- Vitest: 352 av 352
- Playwright: 71 av 71, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Första versionen lät rutnätet lysa svagt genom skarvarna i det svarta,
  vilket hade kunnat avslöja sjöar. Det syntes på skärmdumpen. Dimrutorna
  överlappar nu en pixel.
- Ett av de nya webbläsartesterna påstod sig kontrollera att `?fog=0` inte
  verkar utanför testläge, men kontrollerade ingenting. Det jämför nu
  andelen grön mark i bilden.
- En byggnad som rasar dold i dimman skakar inte längre skärmen.

### Fas 7 – Soldater, strid, kapitulation, vinst och förlust (2026-11-12)

**Skärmdumpar:** `docs/screenshots/fas-7-strid.png` (strid vid basen med
livstaplar, träffblink, vita flaggor, grottor och varningstext),
`docs/screenshots/fas-7-grotta.png` (efter striden: en egen soldat har gått
in i grottan, 1/12), `docs/screenshots/fas-7-nederlag.png` (slutskärmen)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Krigshallen tränar Ramkrigare | Klar | 60 mat och 25 trä, 18 s |
| 2. `attack`-kommando mot enheter och byggnader; förföljelse; skadeformel och anfallstakt | Klar | |
| 3. Automatiskt anfall för stillastående Ramkrigare (inom 6 rutor) | Klar | Bara mot enheter, se avvikelser |
| 4. Grottor: 2 per sida med 12 platser, speglade, nåbara; blockerar sin ruta, kan inte anfallas, inget byggs på eller intill | Klar | |
| 5. Kapitulation: kan inte anfallas eller ges order, räknas inte i befolkningen, går till närmaste egna grotta, platsen reserveras, försvinner om ingen grotta finns | Klar | |
| 6. Byggnader rasar när livet når 0 och frigör sina rutor | Klar | |
| 7. Fiendesidan är passiv tills AI:n kommer | Klar | Den har bara Samlare, som aldrig anfaller självmant |
| 8. Vinst/förlust när en Storide rasar; slutskärm med "Spela igen" | Klar | |
| 9. Livstaplar, träffblink, utfall, vit flagga, bortoning, skärmskakning och larmtext | Klar | |
| 10. Gränssnittet säger "Liv" i stället för "HP" | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: skada = skada − rustning, minst 1 | Godkänt |
| Vitest: slag sker med rätt intervall | Godkänt (direkt, sedan var 24:e steg) |
| Vitest: en Ramkrigare får en Samlare att kapitulera på förväntat antal steg | Godkänt (exakt 73 steg) |
| Vitest: anfallare följer efter ett flyende mål | Godkänt |
| Vitest: Ramkrigare anfaller fiende inom 6 rutor men inte utanför | Godkänt |
| Vitest: en raserad byggnad frigör sina rutor | Godkänt |
| Vitest: en raserad Storide sätter rätt vinnare och stoppar simuleringen | Godkänt, för båda sidor |
| Vitest: en kapitulerad enhet tar ingen mer skada och väljs inte som mål | Godkänt |
| Vitest: den går till närmaste egna grotta, tas bort vid ankomsten, grottans antal ökar med 1 | Godkänt |
| Vitest: befolkningen minskar redan vid kapitulationen | Godkänt |
| Vitest: den trettonde enheten går till den andra grottan | Godkänt |
| Vitest: när alla 24 platser är tagna försvinner nästa enhet direkt | Godkänt |
| Vitest: en enhet går aldrig till motståndarens grotta | Godkänt |
| Vitest: varje sida har 2 grottor, de är speglade och nåbara från startplatsen | Godkänt för 40 frön |
| Vitest: byggplacering på eller intill en grotta nekas | Godkänt |
| Playwright: soldater anfaller fiendens Storide, "Seger" visas | Godkänt, med dragruta och högerklick |
| Playwright: motsvarande för "Nederlag" | Godkänt |
| Playwright: en besegrad enhet hamnar i sin sidas grotta | Godkänt |
| Skärmdump av strid, kapitulerad enhet på väg till grotta och slutskärm | Klar |

Utöver planen testas även: Samlare som slåss på order, anfallare som sprider
sig runt målet, ogiltiga mål, mål som inte går att nå, flyttorder som
avbryter anfall, last som tappas, kapitulerade enheter som inte lyder order
eller kan markeras i grupp, grottor som minns djurens typ, varningstexten,
skärmskakningen, att simuleringen står still efter avgörandet, och att
"Spela igen" ger ett nytt spel.

**Saknas eller avviker**
- **Soldater anfaller självmant bara enheter, inte byggnader.** GDD:t säger
  "fiender". Byggnader anfalls på order, annars skulle sysslolösa soldater
  vandra iväg mot närmaste fiendebyggnad.
- **Arbetare som blir anfallna gör ingenting åt det.** De fortsätter med
  sitt tills de kapitulerar. GDD:t säger bara att Samlare anfaller på order.
- **Grottorna ligger på den egna halvan av kartan**, så en enhet som
  besegras vid fiendens bas går över hela kartan med vit flagga. Det tar
  runt en halv minut.
- **Antalet djur i fiendens grottor syns för spelaren.** Det döljs först
  när krigsdimman finns (fas 8).
- **Grottor går inte att markera.** Antalet står ovanför grottan.
- **Varningen "Din bas anfalls!" kommer bara när en byggnad träffas**,
  inte när enheter anfalls.
- **Byggen under uppförande har ingen livstapel**; deras liv växer av sig
  självt och visas i markeringspanelen.
- **"Spela igen" laddar om sidan** och ger samma karta, eftersom fröet står
  kvar i adressen.
- **En enhet stannar där den står när målet kommer inom räckhåll**, vilket
  kan vara mellan två rutors mittpunkter.
- **Flera anfallare kan dela ruta** när alla rutor runt målet är upptagna.
- **Skärmskakningen går på Phasers egen klocka** och kan vara längre än
  150 ms vid låg bildfrekvens.
- **Testgränssnittet har fått `spawnUnit`**, som skapar enheter ur intet.
  Det finns bara i testläge.
- **Pekskärm:** anfallsorder kräver högerklick. Det hör till fas 10.

**Testresultat**
- Vitest: 329 av 329
- Playwright: 64 av 64, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Simuleringen rapporterar nu händelser per steg, så att renderingen kan
  visa blink, utfall, skakning och varning.
- Tre webbläsartester fallerade först för att nyskapade soldater genast
  anföll fiendens arbetare på eget initiativ och hade flyttat sig när testet
  drog sin ruta. Spelet gjorde rätt. Testerna ställer nu soldaterna utom
  synhåll.
- Första versionen kunde lägga en grotta på kartans yttersta ruta, så att
  halva grottan hängde utanför. Det syntes på skärmdumpen. Grottor håller nu
  2 rutor från kanten.

### Fas 6 – Bygga Visthus och Krigshall (2026-11-12)

**Skärmdumpar:** `docs/screenshots/fas-6-spokbild.png` (byggmeny och grön
kontur på giltig plats), `docs/screenshots/fas-6-ogiltig-plats.png` (röd
kontur över Storiden), `docs/screenshots/fas-6-bygge.png` (Visthus under
uppförande, 71 %), `docs/screenshots/fas-6-fardigt.png` (färdigt Visthus)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Byggmeny på markerad Samlare: Visthus, Krigshall, med kostnad | Klar | |
| 2. Placering med spökbild (grön/röd) och giltighetskontroll enligt GDD | Klar, med undantag | Kravet på utforskad mark kommer med krigsdimman i fas 8 |
| 3. `build`-kommando: kostnaden dras, byggplats på 10 % HP, arbetaren går dit och bygger; fler arbetare bygger snabbare; högerklick på eget bygge låter fler hjälpa till | Klar | |
| 4. Färdiga byggnader blockerar vägsökningen; Visthus är avlämningsplats | Klar | Byggen blockerar redan från placeringen |
| 5. Krigshallen kan markeras men tränar ännu inget | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: giltig/ogiltig placering (på träd, på byggnad, utanför kartan, delvis blockerad) | Godkänt |
| Vitest: kostnad dras vid placering och nekas vid för lite trä | Godkänt |
| Vitest: en arbetare färdigställer ett Visthus på 20 s | Godkänt (exakt 400 steg, inte klart efter 399) |
| Vitest: två arbetare går fortare enligt formeln | Godkänt (267 steg för två, 200 för tre) |
| Vitest: ofärdigt Visthus tar inte emot resurser, färdigt gör det och väljs när det är närmast | Godkänt |
| Vitest: A* går runt den nya byggnaden | Godkänt, även för en enhet som redan var på väg |
| Playwright: välj Samlare → Visthus → klicka på giltig ruta → stega fram; färdigt Visthus och 80 mindre trä | Godkänt |
| Skärmdump med spökbild och färdig byggnad | Klar |

Utöver planen testas även: enhet på byggplatsen, byggnader som inte får
byggas, order utan byggare, arbetare som går till bygget, bygge utan
arbetare, hjälp till pågående bygge, arbetare som inte når bygget, ofärdig
byggnad som inte tränar, röd kontur och klick på ogiltig plats, avbrott med
högerklick och Esc, för dyr byggnad, och Krigshallen som färdig byggnad.

**Saknas eller avviker**
- **Byggplatsen behöver inte vara utforskad.** Det kravet i GDD:t kan inte
  uppfyllas förrän krigsdimman finns (fas 8).
- **Spökbilden är bara fotavtryckets kontur**, inte en bild av byggnaden.
- **Ett bygge blockerar sina rutor direkt när det placeras**, inte först
  när det är färdigt som planen säger.
- **Har man inte råd blinkar träsiffran redan när man klickar på
  byggknappen**, och placeringen startar inte.
- **Ett bygge går inte att avbryta eller riva**, och ingenting återbetalas.
  Utan arbetare står det kvar ofärdigt.
- **Arbetare blir sysslolösa när bygget är klart.** De går inte tillbaka
  till det de gjorde innan.
- **En enhet på byggplatsen gör platsen ogiltig**, även när det är den
  egna byggaren. Det följer GDD:t men kan upplevas som krångligt.
- **Arbetare som bygger kan hamna bakom byggnaden och inte synas.** På
  skärmdumpen av bygget syns en av tre.
- **Pekskärm:** byggplacering fungerar inte med finger. Det hör till fas 10.
- **Ingen garanterat fri plats för en Krigshall nära basen.**
  Kartgenereringen håller bara 4 rutor fria runt startpositionen, och en
  3×3-byggnad ryms inte där bredvid Storiden. Spelaren får hitta en plats
  själv; på standardkartan finns gott om utrymme.

**Testresultat**
- Vitest: 272 av 272
- Playwright: 58 av 58, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Enhets- och byggnadstypernas namn skrivs nu ut i `src/data/types.ts`.
  När enheter pekar på byggnader och byggnader på enheter kan TypeScript
  inte härleda namnen ur tabellerna.
- Tre tester antog en fri plats som kartgenereringen inte garanterar. Det
  är tredje gången samma slags fel uppstår; regeln står nu i
  `architecture.md` under Testgränssnitt.

### Fas 5 – Träna arbetare (2026-11-12)

**Skärmdump:** `docs/screenshots/fas-5-traning.png` (Storiden markerad,
kommandopanelen med två Samlare i kö och förloppsstapel, en fjärde Samlare
färdig)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Produktionssystem: kö (högst 5), träningstid, kostnad dras vid köning och återbetalas vid avbrott | Klar | |
| 2. Befolkningstak (30); köning nekas vid fullt tak eller för lite resurser | Klar | Enheter i kö räknas mot taket |
| 3. Ny enhet dyker upp på närmaste lediga ruta intill byggnaden | Klar | Närmast byggnadens framsida, så att den syns |
| 4. Kommandopanel: byggnad kan markeras; träningsknapp med kostnad; kö med förloppsstapel; klick på köad enhet avbryter | Klar | |
| 5. Återkoppling vid för lite resurser enligt GDD avsnitt 11 | Klar | Siffran blinkar rött i 300 ms och inget köas |

| Test i planen | Resultat |
|---|---|
| Vitest: träning drar 50 mat och ger en Samlare efter 12 s simulerad tid | Godkänt (exakt 240 steg, ingen efter 239) |
| Vitest: avbrott återbetalar | Godkänt |
| Vitest: den sjätte köningen nekas | Godkänt |
| Vitest: köning nekas vid för lite mat, utan att resurser dras | Godkänt |
| Vitest: köning nekas vid fullt befolkningstak, utan att resurser dras | Godkänt |
| Playwright: markera Storiden, klicka "Träna Samlare", stega fram; 4 egna Samlare och 50 mindre mat | Godkänt |
| Skärmdump med kommandopanel och kö | Klar |

Utöver planen testas även: att nya enheter får egna rutor framför
byggnaden, att kön tränas i ordning, avbrott av den som tränas respektive en
som väntar, ogiltiga köplatser, andra spelarens byggnad, att köade enheter
räknas mot taket, panelens placering och knappstorlek, klick på tom köplats,
och den röda blinkningen.

**Saknas eller avviker**
- **Enheter i kö räknas mot befolkningstaket.** Med 28 enheter och 2 i kö
  nekas en tredje. Planen säger bara "vid fullt befolkningstak".
- **Vid fullt befolkningstak blinkar befolkningssiffran rött.** GDD:t
  beskriver bara blinkning för resurser.
- **Full kö ger ingen återkoppling alls.** Klicket gör ingenting.
- **Träningsknappen ser likadan ut när man inte har råd.**
- **Att avbryta den enhet som tränas kastar bort arbetet** men återbetalar
  hela kostnaden.
- **Nya enheter står stilla där de dyker upp.** Samlingspunkt ingår inte i
  MVP:n.
- **Markeringen runt en vald byggnad syns dåligt.** Den gröna konturen
  ritas på marken och döljs till största delen av byggnadens block. Det har
  funnits sedan fas 3 men märks först nu när byggnaden har en funktion.
- **Smala skärmar:** kommandopanelen läggs ovanför markeringspanelen. Under
  cirka 450 px bredd får köplatserna inte plats. Mobilanpassning ligger i
  fas 10.
- **Pekskärm:** knapparna reagerar på tryck, men ett finger på en knapp
  panorerar också kameran. Det åtgärdas i fas 10.
- **Skärmdumpen visar inte den röda blinkningen.** En skärmdump tar längre
  tid än de 300 ms blinkningen varar. Färgen kontrollerades med ett
  tillfälligt bygge där blinkningen var 3 s.

**Testresultat**
- Vitest: 234 av 234
- Playwright: 51 av 51, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Kommandon ger nu tillbaka ett resultat som säger om ordern gick igenom
  och annars varför inte.
- Resursradens textfärg sattes först om varje bildruta, vilket ritar om
  texten varje gång. Nu ändras den bara när blinkningen börjar och slutar.
- Testet för den röda blinkningen läser ett tillstånd, inte pixlar. Att
  texten verkligen blir röd fick kontrolleras separat.

### Fas 4 – Resurser och insamling (2026-11-12)

**Skärmdumpar:** `docs/screenshots/fas-4-insamling.png` (två Samlare på
bär och en på trä, resursraden och markeringspanelen),
`docs/screenshots/fas-4-tomd-kalla.png` (samma plats senare: tre bärsnår
och flera träd är tömda och borta)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Resurskällor med ändlig mängd; tömda källor försvinner och träd blir gångbar mark | Klar | Även tömda bärsnår blir gångbar mark |
| 2. `gather`-kommando: källa → samla (1/s, högst 10) → avlämningsplats → upprepa; byter till närmaste källa av samma typ inom 8 rutor, annars sysslolös | Klar | Lämnar av sin sista last innan den blir sysslolös |
| 3. Spelarens lager i simuleringen; startresurser enligt GDD | Klar | 200 mat och 100 trä, för båda sidor |
| 4. HUD-överkant: mat, trä, befolkning | Klar | |
| 5. Högerklick på resurs med Samlare markerade ger `gather` | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: en Samlare intill källa och Storide levererar exakt 10 enheter efter beräknat antal steg | Godkänt (exakt 200 steg, inget efter 199) |
| Vitest: källan minskar lika mycket som lagret ökar | Godkänt (kontrolleras varje steg i 700 steg) |
| Vitest: en tömd källa tas bort och arbetaren byter till nästa | Godkänt |
| Vitest: utan källor i närheten blir arbetaren sysslolös | Godkänt |
| Playwright: efter gather-order och framstegning visar HUD:en mer mat | Godkänt |
| Skärmdump med arbetare som samlar och HUD | Klar |

Utöver planen testas även: trä och mat hamnar i rätt lager, flera arbetare
på samma källa ställer sig på olika rutor, två arbetare som tömmer samma
källa skapar inga resurser ur intet, inneslutna träd, källor utanför
sökradien, byte av resursslag, flyttorder under insamling, sida utan
avlämningsbyggnad, klick på trädkronan, och att tömda källor försvinner
från kartan utan fel.

**Saknas eller avviker**
- **Markeringspanelen visar vad en egen enhet gör** (t.ex. "Samlar mat
  7/10"). Det står i GDD avsnitt 4 men inte i planen för någon fas.
- **Enheter som bär något får en liten färgad fyrkant.** Det står varken i
  GDD:t eller planen; utan den syns det inte att någon samlar.
- **Hur mycket som finns kvar i en källa visas ingenstans.** GDD:t kräver
  det inte.
- **Orderringen är grön även för insamling.** GDD:t anger bara grön för
  flytt och röd för attack.
- **Byte av resursslag tappar lasten.** En Samlare med 4 trä som skickas
  till bär börjar om på 0. GDD:t säger inget om det.
- **Sysslolösa arbetare syns inte på något särskilt sätt** och det finns
  ingen knapp för att hitta dem.
- **Flera arbetare kan dela ruta** när alla rutor runt en källa är upptagna.
- **Närmaste avlämningsplats räknas fågelvägen**, inte efter vägens längd.
- **Motståndaren har ett lager men gör ingenting** förrän AI:n kommer i
  fas 9.

**Testresultat**
- Vitest: 197 av 197
- Playwright: 44 av 44, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Insamlingen räknar hela simuleringssteg i stället för bråkdelar, så att
  "1 enhet per sekund" blir exakt 20 steg.
- Ett webbläsartest klickade på en enhets gamla läge efter att den redan
  hade börjat gå. Enheter rör sig i realtid även i testläge, så tester
  måste markera först och ge order sedan.

### Fas 3 – Enheter, markering och förflyttning (2026-11-12)

**Skärmdumpar:** `docs/screenshots/fas-3-markerade.png` (tre markerade
Samlare och markeringspanelen), `docs/screenshots/fas-3-dragruta.png`
(dragrutan), `docs/screenshots/fas-3-flyttorder.png` (enheter på väg)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Entiteter i simuleringen; Storide och 3 Samlare per sida vid start | Klar | Storiden är ett hinder med HP |
| 2. A* i 8 riktningar, inga genvägar över hörn, närmaste nåbara ruta vid blockerat mål | Klar | |
| 3. Kommandosystem med `move`; flera enheter sprids runt målet | Klar | |
| 4. Markering: klick, dragruta, Shift-klick, Esc; markeringsellips och orderring | Klar | |
| 5. Mjuk rörelse genom interpolation | Klar | Ingår nu, stod som saknad i fas 2 |
| 6. Markeringspanel i HUD:en (namn och HP) | Klar | |
| 7. `__TEST__.command()` och `__TEST__.tileToScreen()` | Klar | Dessutom `getSelection`, `getHud`, `getOrderMarkerCount`, `centerCameraOnTile` |

| Test i planen | Resultat |
|---|---|
| Vitest: A* hittar kortaste vägen på öppen mark | Godkänt |
| Vitest: A* går runt en mur | Godkänt |
| Vitest: A* skär inte hörn | Godkänt |
| Vitest: närmaste nåbara ruta för blockerat mål | Godkänt |
| Vitest: tom väg när målet är helt avskuret | Godkänt |
| Vitest: enhet med `move`-order står på målrutan efter förväntat antal steg | Godkänt (10 rutor = exakt 80 steg) |
| Playwright: klick på en Samlare markerar den | Godkänt |
| Playwright: dragruta över alla tre markerar tre | Godkänt |
| Playwright: högerklick får dem att stå intill rutan efter framstegning | Godkänt |
| Skärmdump med markerade enheter | Klar |

Utöver planen testas även: markeringsreglerna (Shift, byggnader,
fiendeenheter), klickträffar på enheter och byggnader, texten i
markeringspanelen, att enheter går runt byggnader och aldrig hamnar på
samma ruta, att motståndarens enheter inte lyder spelarens order, att
orderringen försvinner efter 400 ms, och att enheter rör sig i realtid.

**Saknas eller avviker**
- **Pekskärm:** markering och order fungerar inte med finger än. På mobil
  går det bara att panorera. Det står i planen för fas 10.
- **Kameran startar nu vid spelarens bas** i stället för kartans mitt. Det
  stod inte i planen för fas 3, men utan det syns inte de egna enheterna
  vid start.
- **Startenheterna är inte spegelvända mellan sidorna.** Båda sidors
  Samlare står framför sin Storide. Skillnaden är högst ett par rutor.
- **Markeringen ändras när musknappen släpps**, inte när den trycks ned.
  GDD:t säger "samma bildruta som klicket".
- **Fiendens enheter och byggnader går att markera** för att se namn och
  HP. GDD:t säger inget om det. De går inte att ge order.
- **Enheter bakom en byggnad döljs av den** men går fortfarande att klicka
  på och dra en ruta runt.
- **En orderring visas även när enheterna inte kan nå målet** och därför
  står kvar.
- **Enheter kan passera genom varandra** under förflyttning. Det är en
  uttalad förenkling i GDD:t. De stannar aldrig på samma ruta.
- **Vägar räknas inte om när kartan ändras.** Inget ändrar kartan än; det
  behövs i fas 4 och 6.
- **Skärmdumpen av flyttordern visar inte orderringen.** Den hinner tonas
  bort innan bilden tas. Ringen kontrolleras av ett webbläsartest.

**Testresultat**
- Vitest: 159 av 159
- Playwright: 37 av 37, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Första versionen placerade Samlarna bakom Storiden, där de inte syntes.
  Alla tester gick igenom ändå, eftersom testerna klickar på uträknade
  koordinater. Det upptäcktes först på skärmdumpen. Skärmdumpar ska
  granskas, inte bara sparas.
- Två webbläsartester antog att en ruta 4,1 rutor från startpositionen var
  fri. Kartgenereringen garanterar bara 4 rutor. Testerna använder nu en
  ruta som garanterat är fri.
- När målet är ett hinder valdes först den närmaste rutan med lägst index,
  så en enhet kunde gå runt till trädets baksida. Nu väljs den ruta som
  ligger närmast enheten.

### Fas 2 – Simuleringskärna och terräng (2026-11-12)

**Skärmdumpar:** `docs/screenshots/fas-2.png` (kartans mitt, frö 1),
`docs/screenshots/fas-2-startplats.png` (spelarens startplats, frö 1),
`docs/screenshots/fas-2-seed-2.png` (kartans mitt, frö 2)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. `GameState`, fast tidssteg (20 steg/s) och frösatt slumpgenerator | Klar | |
| 2. `?seed=N` styr fröet; standardfrö i `src/data/map.ts` | Klar | Ogiltigt frö ger standardfröet |
| 3. Kartgenerering: gräs, träd, bärsnår, klippa, vatten; punktspeglad; två startplatser i motsatta hörn med resurser inom 8 rutor | Klar | Spelaren i vänstra hörnet, motståndaren i högra |
| 4. Rendering av terrängen med platshållargrafik, djupsorterad | Klar | |
| 5. `__TEST__.getState()` och `__TEST__.advance(n)` | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: samma frö ger identisk karta, olika frön olika kartor | Godkänt (40 frön ger 40 olika kartor) |
| Vitest: kartan är punktspeglad | Godkänt för 40 frön |
| Vitest: gångbar väg mellan startplatserna | Godkänt för 40 frön |
| Vitest: minst 4 bärsnår och 10 träd inom 8 rutor från varje startplats | Godkänt för 40 frön |
| Vitest: slumpgeneratorn ger samma talföljd för samma frö | Godkänt |
| Playwright: `?seed=1` och `?seed=2` ger olika kartor | Godkänt |
| Playwright: `?seed=1` ger samma karta vid två laddningar | Godkänt |
| Skärmdump av kartan med terräng | Klar |

Utöver planen testas även: fritt område runt startplatserna, att sjöar och
klippor håller avstånd till dem, reservkartan när alla försök blir avskurna,
felaktiga startplatser, tidsstegets takt vid olika bildfrekvenser, att
`advance(n)` kör exakt n steg, och att `getState()` ger en kopia.

**Saknas eller avviker**
- **Interpolation mellan simuleringssteg finns inte än.** Ingenting rör sig
  i fas 2, så den byggs i fas 3 tillsammans med enheterna (står i planen
  för fas 3).
- **Resursmängder per källa (150 mat, 100 trä) finns inte i tillståndet.**
  Kartan vet bara var träd och bärsnår står. Mängderna hör till fas 4.
- **Kameran startar fortfarande på kartans mitt**, inte vid spelarens
  startplats. Planen för fas 2 säger inget om det; det passar i fas 3 när
  Storiden finns.
- **Simuleringen går i realtid även i testläge.** `advance(n)` läggs
  ovanpå. Planen säger bara att `advance` stegar direkt.
- **Standardkartan (frö 1) har en stor skog mitt på kartan**, där två
  skogsfläckar har vuxit ihop med sina spegelbilder. Vägen mellan baserna
  går runt den. Frö 2 har ingen sådan skog. Vilket frö som ska vara
  standard kan avgöras i balansfasen.

**Testresultat**
- Vitest: 66 av 66
- Playwright: 26 av 26
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga

**Beslut och lärdomar**
- Slumpgeneratorns tillstånd ligger i `GameState`, så att ett tillstånd är
  ren data som kan kopieras och jämföras.
- Träd, bärsnår och klippor ritas som enskilda bilder med djup efter
  skärmhöjd, så att enheter i fas 3 kan gå bakom och framför dem.

### Fas 1 – Projektuppsättning, deploy och scrollbar karta (2026-11-12)

**PR:** https://github.com/boulwen90-afk/animalplanet/pull/1

**Skärmdumpar:** `docs/screenshots/fas-1.png` (kartans mitt),
`docs/screenshots/fas-1-kartkant.png` (kameran stannad vid kartans övre hörn)

**Avstämning mot planen**

| Punkt i planen | Status | Kommentar |
|---|---|---|
| 1. Vite + TypeScript (strict) + Phaser 3, ESLint, Prettier, Vitest, Playwright | Klar | TypeScript 6.0.3 i stället för senaste 7.x, se avvikelser |
| 2. Mappstruktur enligt `tech-stack.md` | Klar | Bara mappar som fasen behöver. `public/`, `src/sim/systems/` m.fl. finns inte än |
| 3. `ci.yml` och `deploy.yml` | Delvis verifierad | `ci.yml` är grön på pull requesten. `deploy.yml` kan verifieras först efter merge och kräver att Pages är påslaget |
| 4. Isometrisk matematik i `src/sim/map/` | Klar | |
| 5. 64×64 gräsrutor som romber med synliga kanter | Klar | |
| 6. Kamera: piltangenter/WASD, kantpanorering, mittenknapp, ett finger, stannar vid kartans kant | Klar | Se avvikelse om hur "kartans kant" tolkats |
| 7. `?test=1` exponerar `window.__TEST__` med `ready` och `camera` | Klar | |

| Test i planen | Resultat |
|---|---|
| Vitest: ruta → skärm → ruta för alla hörn och mittpunkten | Godkänt (testar dessutom alla 4096 rutor) |
| Vitest: skärmpunkt mitt i en romb ger rätt ruta | Godkänt |
| Playwright: laddar utan konsolfel, `ready` blir sant | Godkänt |
| Playwright: högerpil i 500 ms ökar kamerans x | Godkänt. Farten (900 px/s) testas separat för varje tangent mot spelets egen tid |
| Playwright: kameran lämnar inte kartan efter 10 s panorering | Godkänt, i alla fyra riktningar |
| CI grön på pull requesten | Godkänt (lint, Vitest, bygge och Playwright på GitHub Actions) |
| Pages-adressen visar kartan efter merge | Deploy-jobbet godkänt efter att Pages-miljön tillåtit `main`. Själva sidan kontrolleras av användaren; Claudes session når inte github.io |
| Skärmdump av kartan | Klar |

Utöver planen testas även: WASD, kantpanorering, drag med mittenknapp, att
vänsterknappen inte flyttar kameran, drag med ett finger, och att
`window.__TEST__` saknas utan `?test=1`.

**Saknas eller avviker**
- **Publiceringen är inte verifierad.** Den går inte att testa förrän
  pull requesten är mergad och GitHub Pages är påslaget (Settings → Pages →
  Source: "GitHub Actions").
- **Kamerans gräns.** Planen säger att kameran stannar vid kartans kant.
  Implementationen håller bildens mittpunkt inom kartromben, så upp till
  halva bilden (tre fjärdedelar i ett hörn) kan visa tomrum utanför kartan.
  Skäl: kartan är en romb, och en rektangulär gräns visade nästan bara tomrum
  i hörnen.
- **TypeScript 6.0.3** i stället för 7.x, eftersom typescript-eslint inte
  stöder 7 ännu.
- **Branchnamn.** Fasen ligger på `claude/compassionate-archimedes-ztanms`
  (namnet tilldelas av Claude Code-sessionen), inte på en branch med fasnamn.
- **`deploy.yml` kör inte Playwright**, bara lint, Vitest och bygge.
  Playwright körs på pull requesten.
- `npm audit` rapporterar en sårbarhet av måttlig grad i `minimatch`, som
  dras in av ESLint-verktygen. Den finns bara i utvecklingsverktygen och
  följer inte med i det publicerade spelet.

**Testresultat**
- Vitest: 20 av 20
- Playwright: 19 av 19, även med webbläsaren nedbromsad 8 och 16 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i headless-webbläsare: inga (WebGL-renderare)

**Beslut och lärdomar**
- Phaser begränsar sitt `delta` till 1/60 s under de första 120 bildrutorna
  och när sidan saknar fokus. I headless-webbläsaren (ca 20 bilder/s) gick
  kameran därför med 300 px/s i stället för 900. Kameran räknar nu på verklig
  tid mellan bildrutor. Simuleringens tidssteg i fas 2 måste göra likadant.
- Kartrutorna ritas med en Blitter: 4096 rutor i ett ritanrop.
- CI gick igenom en gång och fallerade nästa, utan kodändring emellan. Två
  tester mätte kamerans fart mot väggklockan. GitHub-maskinerna ritar
  långsammare än 10 bilder/s, och eftersom varje bildruta räknas som högst
  100 ms gick kameran då långsammare i verklig tid (180 och 270 px på 500 ms
  i stället för 450). Felet återskapades lokalt med nedbromsad webbläsare.
  Testerna mäter nu fart mot spelets egen tid (`__TEST__.elapsedMs`).
  Tester i kommande faser ska stega simuleringen i stället för att vänta
  på verklig tid.

## Efter MVP:n

### Fas R4a: aporna går att spela (2026-12-25)

Användaren godkände förslaget för aporna med **"Ja"** på frågan
"Godkänner du förslaget för aporna, så att jag börjar med fas R4a?".
Förslaget står sist under "Rasernas styrkor" i
`implementation-plan.md`. Pull request 37 (fas R2) mergades före det på
användarens "Ja hör det".

**Skärmdumpar** (frö 3): `docs/screenshots/apor-r4a-startskarm.png`
(1280×720: "Din klan: apor", knappen "Lianbrödraskapet ›", texten "bygg
en Stavgård och träna Stavbröder"), `apor-r4a-liten-startskarm.png`
(320×568) och `apor-r4a-liggande-startskarm.png` (667×375), båda med
apor på båda sidor, som är de längsta namnen;
`apor-r4a-bas.png` (en apbas med nio byggnader, flätverk och port,
Stavbröder och Slungare), `apor-r4a-stavgard.png` (Stavgården markerad:
"Liv 595/595", "Träna Stavbroder, 48 mat, 20 trä"),
`apor-r4a-byggmeny.png` (en Plockare markerad: "Samlar 1,25/s ·
Rustning 0" och byggmenyns flik Ekonomi) och `apor-r4a-slungare.png`
(fyra Slungare mot fyra Ramkrigare, med stenar i luften). Figurernas
och byggnadernas förhandsbilder ligger i `assets/previews/ape_*/`.

**Vad som är gjort**

- **Tre enheter** med de godkända värdena (`APE_UNITS`): Plockare,
  Stavbroder och Slungare. Var och en är björnarnas motsvarighet med
  skillnaderna utskrivna.
- **Tretton byggnader** (`APE_BUILDINGS`) med björnarnas pris och
  funktion, 85 % av livet och 75 % av byggtiden. Nötlunden ger en mat
  per 2,0 s och Näthyddan en per 1,3 s. Liantornet gör 9 i skada och
  Salvkojan läker 2 liv per sekund, som tigrarnas.
- **Samma fem uppgraderingar**; apornas typer står i listorna.
- **Slungans sten** är en ny sorts projektil (`stone`) med egen bild.
- **Startskärmen** bläddrar mellan tre klaner. `?race=ape` och
  `?enemy=ape` fungerar.
- **Datorspelaren** spelar aporna utan ändring i sin kod.
- **Figurerna:** en ny rasfigur (`races/ape.toml`) i tre versioner, med
  två nya vapen i pipelinen (stav, slunga) och en stenpåse.
- **Byggnadernas bilder:** björnarnas former i apornas färger, tretton
  atlaser.

**Avstämning mot förslaget, punkt för punkt**

| Punkt i förslaget | Utfall |
|---|---|
| Plockare: 40 mat, 30 liv, fart 2,5, skada 3, samlar 1,25/s, bär 12 | Gjort. Mätt: 12 trä hemburna på 176 steg mot Samlarens 10 på 180 |
| Stavbroder: 48 mat 20 trä, 75 liv, fart 2,4, skada 8, 1,2 s, rustning 0 | Gjort. Vinner över en Samlare, förlorar mot en Ramkrigare och mot en Glödklo |
| Slungare: 36 mat 20 trä, 45 liv, fart 2,2, sten 7, 1,1 s, räckvidd 7, slag 3 | Gjort |
| Tretton byggnader, samma pris och funktion, byggtid 75 %, liv 85 % | Gjort. En Plockare reser en Trädkoja på 11 s där en Samlare tar 15 s för ett Ide |
| Nötlund 1 mat per 2,0 s, Näthydda 1 per 1,3 s | Gjort |
| Liantorn 9 i skada (12 i sten), Salvkoja 2 liv/s | Gjort |
| Samma fem uppgraderingar, ingen ny regel | Gjort. Ingen fil i `src/sim/` är ändrad utom testerna |
| En ny apfigur i tre versioner | Gjort |
| Tretton byggnader i björnarnas former med apornas färger och sigill | Gjort, med en avvikelse i färgen, se nedan |
| En rund sten som slungans projektil | Gjort: 15×9 px, ljusgrå, utan lagfärg |
| Startskärmen bläddrar mellan tre klaner; `?race=ape`, `?enemy=ape` | Gjort. Får plats på 320×568 och 667×375 med "Lianbrödraskapet" på båda knapparna |
| Datorspelaren spelar aporna utan ändring | Gjort. Bygger bara apornas saker och anfaller |
| Uppdelning R4a och R4b | R4a är den här fasen. **R4b (balansen) är inte gjord** |

**Avvikelser och sådant jag har bestämt själv**

1. **Takens färg.** Förslaget sa "lövgröna tak". Det första försöket
   (`#4f8f3c`) var samma gröna som gräset och träden, och taken
   försvann mot marken. Taken är nu djupare och kallare gröna
   (`#2a7048`). Säg till om de ska ha en annan färg.
2. **Trädkojan har halmtak**, inte grönt: bostaden har ett eget tak i
   björnarnas beskrivning, som gäller före rasens färger. Det är
   likadant för tigrarnas Lya.
3. **Nötlunden ser ut som en åker** med säd, och Näthyddan som en
   fiskehytta: formerna är björnarnas. Egna former ingick inte.
4. **Figurernas utseende:** silvergrå päls, ljust ansikte, lång svans,
   0,92 av björnens höjd. Stavbrodern har tunika, skärp och pannband i
   lagfärgen och en lång stav; Slungaren en slunga, en mössa och en
   stenpåse. På spelets avstånd liknar aporna björnarna mer än
   tigrarna gör: de är korta och breda båda två. Det som skiljer är
   pälsens färg, det ljusa ansiktet, de långa armarna och vapnen.
5. **Avrundning:** halva liv och sekunder är avrundade uppåt (Näthydda
   297,5 → 298, Flätverk 212,5 → 213, Liantorn 22,5 → 23 s, Slungplan
   22,5 → 23 s, Stavgård 26,25 → 26 s, Silversmedja 26,25 → 26 s).
6. **Takten i markeringspanelen skrivs med två decimaler.** Annars hade
   Plockarens 1,25 visats som "1,3/s". Björnarnas och tigrarnas rader
   är oförändrade ("1/s", "1,2/s", "1,4/s").
7. **Språket:** pluralen "Stavbröder", "en Trädkoja" (de andra
   byggnaderna "ett" eller "en" efter namnet), "Slungar sten på
   avstånd".
8. **Stenen har ingen lagfärg.** En sten har inget att färga. Vems den
   är syns på vem som kastar.
9. **Slungaren kastar med kastarens animation**, alltså en rörelse
   över axeln med slungan i handen, inte en snurrande slunga. En egen
   animation ingick inte.

**Inte gjort**

- **Balansen är inte mätt.** Apornas värden är förslagets, oprövade mot
  björnar och tigrar. Det är fas R4b. Mätskriptet mäter i dag bara
  tigrar mot björnar och behöver kunna ta vilka två raser som helst.
- Inga egna byggnadsformer för aporna.
- Datorspelaren utnyttjar inte apornas ekonomi med flit (den bygger
  som den bygger för de andra raserna).

**Kontroller**

- `npm run lint`: utan anmärkning.
- `npx vitest run`: 1394 av 1394 (1284 före fasen). Nya: 39 i
  `src/sim/apes.test.ts`, raderna för apornas tre figurer och tretton
  byggnader i atlas-testerna, stenens bild och Plockarens rad i
  markeringspanelen.
- **Nio äldre tester i sju filer är ändrade.** De räknar upp vilka
  typer som har en viss egenskap ("ingen annan byggnad läker än
  tigrarnas Balsamhydda") och föll när aporna fick sina
  motsvarigheter: `fortify`, `healing`, `research`, `shooting`,
  `throwing`, `trading` och `walls`. Uppräkningarna har fått apornas
  typer och en kontroll av apornas värde. Inget annat äldre
  enhetstest är ändrat utom `races.test.ts`, som räknar upp raserna.
- `npm run build`: utan fel.
- Webbläsartester (Chromium): 243 av 243 (232 före fasen). Nya: åtta i
  `tests/e2e/apes.spec.ts` och byggmenyns knappar för aporna på tre
  skärmstorlekar. Testet för klanknapparna i `tigers.spec.ts` går nu
  tre varv (björnar, tigrar, apor, björnar), och testerna för små
  telefoner har apor på båda sidor.
- Med strypt processor (`E2E_CPU_THROTTLE=8`): 243 av 243 (24,0
  min).
- Mutationskontroll: arton fel införda ett i taget i en kopia av
  arbetsträdet (apornas värden för enheter och byggnader, start,
  uppgraderingslistor, stenens sort och bild, kasthöjden, panelens
  decimaler, klanens namn). Vart och ett fälldes av minst ett test.
- Skärmdumparna är tagna och granskade; inga konsolfel.

### Fas R2: tigrarnas bakhåll (2026-12-25)

Användaren beställde fasen med **"Ja hör det"** på frågan om jag skulle
merga pull request 36 och fortsätta med R2. Planens rad: "Tigrarnas
särdrag: bakhåll. En tiger intill skog syns för fienden först på 3
rutors håll". Pull request 36 (fas S1) mergades när CI var grön.

**Skärmdumpar** (1280×720, frö 3):
`docs/screenshots/tigrar-r2-bakhall-egna.png` (spelarens tigrar: två
vid skogsbrynet, blekare och med grönt blad, den markerade med "Liv
70/70 · I bakhåll"; en ute på ängen utan märke; en fientlig Ramkrigare
som inte ser de två), `tigrar-r2-bakhall-dold.png` (björnarnas sida av
samma plats: en fientlig Strövare på ängen syns, den vid skogsbrynet
inte, fast en Samlare står fem rutor från den) och
`tigrar-r2-bakhall-synlig.png` (Samlaren har gått fram till tre rutor,
och Strövaren vid skogsbrynet syns).

**Vad som är gjort**

- **En tiger intill skog är gömd.** "Intill" är en av de åtta rutorna
  runt tigerns egen. Det gäller Strövare, Glödklo och Gnistkastare,
  inte byggnader.
- **Fienden ser den först på 3 rutors håll**, mätt som synfält, från
  en enhet eller en färdig byggnad. Till dess kan den inte angripas:
  soldater vänder sig inte mot den, torn skjuter inte, en order att
  anfalla den avvisas, och den som jagar en tiger tappar den när den
  når skogen.
- **Den som slår eller kastar syns i 3 sekunder.**
- **Det gäller också mot datorspelaren** och med dimman avstängd.
  Datorspelaren räknar inte en gömd tiger som inkräktare vid sin bas
  (den fortsätter laga och skickar inga vakter), och en soldat i en våg
  går vidare förbi en gömd tiger.
- **Ägaren ser det:** tigern ritas med 65 % opacitet och har ett
  ljusgrönt blad (13 × 9 px) över livstapeln; panelen visar "I
  bakhåll".
- Värdena ligger i `RACES.tiger.ambush` (`cover: 'tree'`,
  `seenWithin: 3`, `exposedSeconds: 3`).

**Avstämning mot planen**

| Planen | Utfall |
|---|---|
| En tiger intill skog syns för fienden först på 3 rutors håll | Gjort. "Intill" och "3 rutor" är preciserade enligt ovan |
| Testas med enhetstester | 28 nya i `ambush.test.ts`, två i `ai.test.ts`, ett i `selectionInfo.test.ts` |
| Syns i spelet | Gjort: blad, blekare figur, text i panelen; två webbläsartester |
| Balansen mäts om (40–60 % på varje bana) | Gjord, se nedan. **Uppfyllt över 48 matcher per bana; Vindstäppen 38 % på frö 1–12** |

**Balansen, mätt om** (samma mått som förut: Medel mot Medel, 24 frön
från båda sidor, 48 matcher per bana; ingen oavgjord)

| Tigrarnas vinster | Bärnstensdjungeln | Dimsjöarna | Granheden | Vindstäppen | Alla |
|---|---|---|---|---|---|
| Före fasen (efter S1), alla 24 frön | 22 av 48 (46 %) | 21 (44 %) | 24 (50 %) | 20 (42 %) | 87 av 192 (45 %) |
| **Nu, frö 1–12** | 13 av 24 (54 %) | 11 (46 %) | 12 (50 %) | 9 (38 %) | 45 av 96 (47 %) |
| **Nu, frö 13–24** | 13 (54 %) | 10 (42 %) | 11 (46 %) | 11 (46 %) | 45 av 96 (47 %) |
| **Nu, alla 24 frön** | 26 av 48 (54 %) | 21 (44 %) | 23 (48 %) | 20 (42 %) | 90 av 192 (47 %) |

Tigrarna vann 46 gånger som spelare ett och 44 som spelare två.
Skillnaden mot före fasen (tre vinster av 192) är inom mätfelet.
Datorspelaren ställer sig inte i bakhåll med flit; det den får ut av
det är att dess tigrar ibland råkar stå eller gå intill träd.

**Saknas, avviker eller är osäkert**

- **Bakhållet är bara mätt mellan datorspelare**, som inte utnyttjar
  det. Hur starkt det är i händerna på en människa är inte mätt. En
  människa kan ställa en hel här vid skogsbrynet och få första slaget
  mot allt som går förbi, och låta Strövare hugga ved osedda.
- **Tigrarnas arbetare är ofta gömda**, eftersom de hugger ved intill
  träd. Det följer av regeln och är inte en egen avsikt i planen. En
  björnspelare som vill störa tigrarnas vedhuggning måste fram till 3
  rutor.
- **Vindstäppen** ligger på 42 % (38 % på frö 1–12), i målets nedre
  kant som förut. Banan har minst skog, så bakhållet gör minst där.
- **Datorspelaren lär sig inget nytt.** Den lägger sig inte i bakhåll
  och letar inte efter gömda tigrar; den går som förut mot
  huvudbyggnaden.
- **Ingen bild eller ljud när en tiger röjs.** Den blir bara synlig.
- **På en telefon** är bladet lika stort som på en dator (13 × 9 px);
  det är inte prövat hur väl det syns där.
- **Bara Medel är mätt.**

**Sådant jag har bestämt** (planen säger bara en mening)

1. **"Intill skog"** är en trädruta bland de åtta runt enheten.
2. **Bakhållet gäller mot datorspelaren och med dimman av.** Annars
   hade det inte gjort något i spelet som det är i dag, där
   motståndaren alltid är datorn och den ser hela kartan.
3. **Slag och kast röjer i 3 sekunder.** Utan det kunde en
   Gnistkastare (räckvidd 6) kasta från skogsbrynet utan att någonsin
   kunna angripas.
4. **Alla tre tigerenheterna gömmer sig**, också arbetaren.
5. **En byggnad under uppförande upptäcker ingen** (den ser 2 rutor),
   och en kapitulerad enhet varken gömmer sig eller upptäcker.
6. **Hur det visas:** blad, 65 % opacitet och texten "I bakhåll".
7. **Inget stridsvärde är ändrat.**

**Tester**

- Lint utan anmärkning. Enhetstester: 1284 av 1284 (31 nya: 28 i
  `ambush.test.ts`, två för datorspelaren, ett för markeringspanelen).
- Webbläsartester (Chromium): 232 av 232, varav två nya
  (`ambush.spec.ts`: en egen tiger vid skogsbrynet är märkt, blek och "I
  bakhåll" och blir som vanligt ute på ängen; en fientlig tiger vid
  skogsbrynet ritas inte och går inte att markera förrän en egen enhet
  är 3 rutor från den). Med processorn strypt åtta gånger: 232 av 232.
- Mutationskontroll: tolv fel införda ett i taget (gömda enheter syns;
  4 rutor i stället för 3; slag röjer inte; kast röjer inte; ingen
  täckning på snedden; en kapitulerad enhet upptäcker; en kapitulerad
  tiger förblir gömd; ett bygge upptäcker; panelen röjer fiendens
  bakhåll; 2 sekunder i stället för 3; datorspelarens två filter
  borttagna). Vart och ett fälldes av minst ett test. **Första
  försöket med datorspelarens filter fällde inget test:** mitt första
  test såg ingen skillnad, eftersom ordern mot en gömd tiger ändå
  avvisas. Testet är omskrivet (lagningen vid basen fortsätter medan
  tigern är gömd) och ett till är tillagt (en soldat i en våg går
  vidare), och båda fäller nu var sitt filter.
- Alla 1253 tidigare enhetstester gick igenom oförändrade med bakhållet
  inlagt: matcher mellan björnar är desamma som förut.
- Spelet startar i en headless-webbläsare utan konsolfel som tigrar och
  som björnar mot tigrar; skärmdumparna ovan är tagna och granskade.

### Fas S1: björnarnas försvar (2026-12-25)

Användaren godkände förslaget "Rasernas styrkor" med **"Ja på allt"**
(värdena, och ordningen: först en liten fas för björnarnas försvar,
sedan R2, sedan aporna före vargarna). Det här är den lilla fasen.
Förslaget står i `implementation-plan.md` och i GDD:t avsnitt 5.

**Skärmdumpar** (1280×720, frö 3):
`docs/screenshots/forsvar-s1-stentorn.png` (ett markerat Stentorn med
"Liv 800/800 · Skada 14 · Räckvidd 7", Smedjan och Örtstugan intill),
`docs/screenshots/forsvar-s1-smedja.png` (Smedjans knappar, Stentorn
med "+60 % liv, +4 skada, +1 räckvidd", och en skadad Ramkrigare som
läks) och `docs/screenshots/forsvar-s1-glodhard.png` (tigrarnas
Glödhärd med "+3 skada" och "+20 % fart, Strövare").

**Vad som är gjort**

| | Björnar före | Björnar nu | Tigrar (oförändrat) |
|---|---|---|---|
| Tornets skada per skott | 9 | **10** | 9 |
| Tornets skada som Stentorn | 12 | **14** | 12 |
| Stugans läkning | 2 liv/s | **3 liv/s** | 2 liv/s |

- **Vakttornet** gör 10 i skada. En Glödklo som går fram till tornet
  är slagen efter sju skott (9,3 s), en Gnistkastare efter fem, en
  Strövare efter tre och en Ramkrigare efter tolv (16,8 s; mot
  tigrarnas Bambutorn tretton skott, 18,3 s).
- **Stentorn** ger björnarnas torn 4 i skada och tigrarnas 3. Knappen
  säger det: "+60 % liv, +4 skada, +1 räckvidd" i Smedjan och "+3
  skada" i Glödhärden. Priset, tiden, livet och räckvidden är desamma.
- **Örtstugan** läker 3 liv per sekund. En Ramkrigare som slåss mot en
  annan intill stugan står 20,5 s i stället för 13,3 s utan stuga (16,9
  s med 2 liv per sekund). Från 1 liv till 100 tar 33 s (49,5 s förut).
- **Tigrarnas Bambutorn och Balsamhydda** har kvar 9, 12 och 2 liv per
  sekund. De skriver nu ut värdena själva i datan i stället för att
  följa björnarnas.
- **Rättat i förbifarten:** på knappen för Verktyg stod "+20 % fart,
  Samlare" också i tigrarnas Glödhärd, fast uppgraderingen där gäller
  Strövare. Knappen namnger nu rasens egen arbetare. Det är samma kod
  som väljer "+4" eller "+3" för Stentorn.

**Rättelse av förslaget.** I förslaget som användaren godkände skrev
jag Vakttornets dåvarande skada som 8. Den var 9. Målvärdena (10 och
14) är de godkända och är de som är byggda, men steget är alltså +1 och
+2, inte +2 och +2. Eftersom uppgraderingen Stentorn gav +3 åt båda
raserna krävde 14 för björnarna och 12 för tigrarna att uppgraderingen
kan ge olika per byggnadstyp; det är nytt i datan (`FortifyLevel.for`).

**Balansen, mätt om**

Samma mått som i fas R1b: två datorspelare på Medel, en av varje ras,
24 frön per bana, varje frö från båda sidor (48 matcher per bana, 192
i allt). Ingen match slutade oavgjord. Tigrarna vann 45 gånger som
spelare ett och 42 som spelare två.

| Tigrarnas vinster | Bärnstensdjungeln | Dimsjöarna | Granheden | Vindstäppen | Alla |
|---|---|---|---|---|---|
| Före fasen, alla 24 frön | 24 av 48 (50 %) | 24 (50 %) | 24 (50 %) | 20 (42 %) | 92 av 192 (48 %) |
| **Nu, frö 1–12** | 11 av 24 (46 %) | 9 (38 %) | 14 (58 %) | 8 (33 %) | 42 av 96 (44 %) |
| **Nu, frö 13–24** | 11 (46 %) | 12 (50 %) | 10 (42 %) | 12 (50 %) | 45 av 96 (47 %) |
| **Nu, alla 24 frön** | 22 av 48 (46 %) | 21 (44 %) | 24 (50 %) | 20 (42 %) | 87 av 192 (45 %) |

Datorspelaren bygger ett Vakttorn på Medel men ingen Örtstuga, och den
köper inte Stentorn. **Mätningen prövar därför bara tornets 10 i skada.**
Örtstugans 3 liv per sekund och Stentornets 14 är inte med i den.

**Avstämning mot det godkända**

| Godkänt | Utfall |
|---|---|
| Vakttornet gör 10 i skada | Gjort |
| Stentornet gör 14 | Gjort |
| Örtstugan läker 3 liv/s | Gjort |
| Bambutornet och Balsamhyddan behåller sina värden | Gjort: 9 (12 i sten) och 2 liv/s. Förslaget sade 8 för tornet; det var fel, se rättelsen |
| Ny mätning av balansen | Gjord, 192 matcher |
| Målet 40–60 % för vardera på varje bana | **Uppfyllt över 48 matcher per bana** (tigrarna 42–50 %). **Inte uppfyllt i varje halva:** på frö 1–12, som är målets egna tolv frön, vinner tigrarna 38 % på Dimsjöarna och 33 % på Vindstäppen |

**Prövat och inte infört** (alla 24 frön)

| Ändring för tigrarna | Tigrarnas vinster | Varför inte |
|---|---|---|
| Gnistkastaren kastar för 10 (9) | 96 av 192 (50 %); 56 %, 46 %, 56 %, 42 % per bana | Vindstäppen rör sig inte, och på frö 1–12 hamnar två banor över målet i stället (67 % och 63 %) |
| Glödklon går 3,1 rutor/s (2,9) | 87 av 192 (45 %); 58 %, 40 %, 38 %, 46 % per bana | Samma snitt, Granheden under målet, och Dimsjöarna 17 % på frö 1–12 |

**Saknas, avviker eller är osäkert**

- **Tigrarna har tappat fem vinster av 192** (48 % → 45 %), och två
  banor ligger under 40 % på frö 1–12. Med 24 matcher är osäkerheten
  ungefär tio procentenheter åt vardera hållet, så halvorna säger lite
  var för sig: en liten ändring av Glödklons fart flyttar Dimsjöarna
  från 38 % till 17 % på samma frön utan att snittet ändras. Jag har
  därför inte ändrat något av tigrarnas värden. Bakhållet i fas R2
  stärker tigrarna, och då mäts allt om.
- **Vindstäppen ligger kvar på 42 %**, i målets nedre kant, som i fas
  R1b.
- **Örtstugan och Stentornet är inte med i mätningen**, se ovan. Hur
  mycket de betyder mot en människa är inte mätt.
- **Matcher mellan björnar är ändrade**: tornet skjuter hårdare för
  båda sidor, också för datorspelaren på alla tre nivåerna.
  Enhetstesterna för nivåerna går igenom, men hur svår datorn är för en
  människa är inte mätt om.
- **Bara Medel är mätt**, som i fas R1b.
- **Apornas och vargarnas värden** i tabellen är inte byggda eller
  mätta; de är startvärden för sina faser.

**Sådant jag har bestämt**

1. **Stentornets skada skiljs per byggnadstyp i samma uppgradering**
   (`FortifyLevel.for`), inte med en egen uppgradering för tigrarna.
2. **Smedjans knapp visar värdena för den ras som äger byggnaden**, och
   namnger rasens egen arbetare på Verktyg.
3. **Inget av tigrarnas stridsvärden är ändrat**, av skälen ovan.
4. **Fasen heter S1** ("styrkor"); den fanns inte i fastabellen förut.

**Tester**

- Lint utan anmärkning. Enhetstester: 1253 av 1253 (fyra nya: tigrarnas
  torn och hydda mot björnarnas, Balsamhyddans 2 liv per sekund,
  tigrarnas värden i markeringspanelen och Glödhärdens knappar; ett
  femtontal ändrade till de nya värdena).
- Webbläsartester (Chromium): 230 av 230, varav ett nytt (tigrarnas
  torn, hydda och Glödhärd visar sina egna värden). **Första körningen
  gav 229 av 230:** testet för Stentorn räknade själv med 12 i skada per
  pil på en rad som jag hade missat. Spelet gjorde rätt (14); testet är
  rättat och går igenom, också med processorn strypt åtta gånger. Den
  strypta körningen av hela sviten gav 229 av 230 med samma test, före
  rättelsen; efter den är bara det testet kört om strypt, inte hela
  sviten.
- Mutationskontroll: sju ändringar införda en i taget i en kopia
  (tornet tillbaka till 9, stugan till 2, uppgraderingen utan
  `for`, Bambutornet och Balsamhyddan utan egna värden, knappen utan
  rasens bonus, knappen utan rasens arbetare). Varje fälldes av tre
  till sju enhetstester.
- Spelet startar i en headless-webbläsare utan konsolfel som björnar
  och som tigrar; skärmdumparna ovan är tagna och granskade.

### Fas R1b: balansen mellan tigrar och björnar (2026-12-24)

Användaren beställde fasen med **"Ja på allt, merga och kör R1b"**, som
också godkände de bärnstensfärgade taken från fas R1a. Målet står i
`implementation-plan.md`: när två datorspelare på Medel möts, en av
varje ras, vinner vardera mellan 40 och 60 % över tolv frön på varje
bana.

**Skärmdump:** `docs/screenshots/tigrar-r1b-gnistkastare.png`
(1280×720, frö 3): en markerad Gnistkastare med "Liv 50/50". De tre
Gnistkastarna är utsatta med testkroken, därav "Befolkning 6/5".

**Vad som är gjort**

- **Ett värde är ändrat:** Gnistkastaren har 50 liv i stället för 45.
  Den tål då sju kast av en Ramkastare i stället för sex, och
  fortfarande fem slag av en Ramkrigare.
- Inget annat i spelet är ändrat. Matcher mellan björnar berörs inte:
  värdet gäller bara tigrarnas enhet.

**Så mättes det**

Varje frö spelas två gånger, med raserna på ombytta sidor, så tolv frön
är 24 matcher per bana. Båda sidor är datorspelare på Medel. Ingen match
slutade oavgjord (gränsen var 45 minuter). Vilken sida tigrarna står på
spelar ingen roll: 43 vinster av 96 som spelare ett och 41 av 96 som
spelare två, med startvärdena.

| Tigrarnas vinster | Bärnstensdjungeln | Dimsjöarna | Granheden | Vindstäppen | Alla |
|---|---|---|---|---|---|
| Startvärdena, frö 1–12 | 13 av 24 (54 %) | 10 (42 %) | 11 (46 %) | 10 (42 %) | 44 av 96 (46 %) |
| Startvärdena, frö 13–24 | 12 (50 %) | 11 (46 %) | 7 (29 %) | 10 (42 %) | 40 av 96 (42 %) |
| **Gnistkastare 50 liv, frö 1–12** | 13 (54 %) | 11 (46 %) | 14 (58 %) | 10 (42 %) | 48 av 96 (50 %) |
| **Gnistkastare 50 liv, frö 13–24** | 11 (46 %) | 13 (54 %) | 10 (42 %) | 10 (42 %) | 44 av 96 (46 %) |
| **Gnistkastare 50 liv, alla 24 frön** | 24 av 48 (50 %) | 24 (50 %) | 24 (50 %) | 20 (42 %) | 92 av 192 (48 %) |

**Avstämning mot målet**

| Mål | Utfall |
|---|---|
| Två datorspelare på Medel, en av varje ras | Gjort |
| Tolv frön på varje bana | Gjort, med varje frö spelat från båda sidor (24 matcher). Dessutom tolv frön till, för att se om resultatet håller |
| Vardera vinner 40–60 % på varje bana | **Uppfyllt** på alla fyra banor, både på frö 1–12, på frö 13–24 och sammanlagt (tigrarna 42–58 %) |

**Prövat och förkastat** (frö 1–12 där inget annat står)

| Ändring | Tigrarnas vinster | Varför inte |
|---|---|---|
| Glödklo 75 liv (70) | 150 av 192 (78 %); 71–88 % per bana | Glödklon tål då åtta slag av en Ramkrigare i stället för sju och vinner duellen. För mycket |
| Glödklo slår var 0,95 s (1,0) | 57 av 96 (59 %); 71 % på två banor | Två banor utanför målet |
| Glödklo slår var 0,9 s | 69 av 96 (72 %) | För mycket |
| Glödklo tränas på 16 s (18) | 47 av 96 (49 %); 29 % på Dimsjöarna | En bana utanför målet, och träningstiden skulle skilja sig från björnarnas |

**Det viktigaste fyndet: balansen är mycket känslig.** Fem liv till för
Glödklon flyttar tigrarnas vinster från 44 % till 78 %. Orsaken är att
skadan kommer i hela slag: en Ramkrigare gör 10 i skada, så 70 liv är
sju slag och 71–80 liv åtta, och i duellen mellan Glödklo och
Ramkrigare skiljer det ena slaget vem som vinner (med startvärdena
vinner Ramkrigaren med 4 liv kvar). Matcherna mellan datorspelarna
förstärker sedan skillnaden: den som vinner första sammandrabbningen
vinner oftast matchen. Varje ändring av stridsvärden behöver därför
mätas om, och bör väljas så att den inte passerar en sådan tröskel av
misstag.

**Saknas, avviker eller är osäkert**

- **Skillnaden mellan 44 % och 48 % är inom mätfelet.** Med 192 matcher
  är osäkerheten ungefär fyra procentenheter åt vardera hållet. Det som
  talar för ändringen är att ingen bana längre faller utanför målet i
  någon av frönas två halvor (Granheden gjorde det med startvärdena, 29
  % på frö 13–24).
- **Vindstäppen ligger kvar på 42 %**, i målets nedre kant, i alla
  mätningar. Jag har inte hittat någon ändring som lyfter den banan utan
  att lyfta de andra för mycket.
- **Bara Medel är mätt.** Nybörjare och Proffs, och en människa mot
  datorn, är inte mätta.
- **Datorspelaren spelar tigrar som björnar.** Balansen gäller den
  taktiken; en människa som utnyttjar tigrarnas fart kan få ett annat
  utfall.
- **Ingen mätning ligger i testsviten.** 192 matcher tar tio minuter.
  Värdet och trösklarna hålls av ett enhetstest; mätningen görs om för
  hand när värden ändras.

**Sådant jag har bestämt**

1. **Gnistkastarens liv**, inte Glödklons värden, är det som ändrats,
   av skälet ovan.
2. **Båda sidbyten räknas**, så tolv frön är 24 matcher per bana.
3. **Tolv frön till** är mätta utöver målets tolv.
4. **Mätskriptet ligger utanför repot** (en tillfällig testfil som tas
   bort efter körningen), som i tidigare faser.

**Önskemål från användaren under fasen (2026-12-24)**

"Olika raser bör ha olika styrkor. En ras kan vara bättre på att skaffa
förnödenheter, en är bättre på försvar etc". Inget av det är byggt i
den här fasen. I dag skiljer sig raserna bara i strid och i
byggnadernas liv; ingen ras är bättre på förnödenheter, annat än att
Strövarna går fortare och därför hinner fler vändor (uträknat, inte
mätt: 6 % mer med 6 rutor till lagret, 9 % med 12). Ett förslag med
värden står sist i `implementation-plan.md` under "Rasernas styrkor
(förslag, inte godkänt)" och väntar på användarens svar.

**Tester**

- Lint utan anmärkning. Enhetstester: 1249 av 1249. Inget test är
  nytt; testet för Gnistkastarens värden är ändrat till 50 liv och
  håller dessutom trösklarna balansen vilar på (sju kast av en
  Ramkastare, fem slag av en Ramkrigare).
- Webbläsartester (Chromium): 229 av 229, och 229 av 229 med processorn
  strypt 8 gånger. Firefox och WebKit körs bara i CI.
- Bygget går igenom, och spelet startar utan konsolfel (även på
  skärmdumpens sida).
- Mätningen med värdet inskrivet i spelets data ger exakt samma 192
  utfall som provkörningen där värdet sattes av mätskriptet.
- Kontrollen att testerna fångar fel: med livet tillbaka på 45 faller
  testet för Gnistkastarens värden. Ändringen är återställd.

### Fas R1a: tigrarna går att spela (2026-12-24)

Fas R1 började med ett namnförslag för tigrarnas enheter och byggnader
och fyra punkter till. Användaren svarade **"Kör som rekommenderas"**,
och det godkände: namnen; att tigrarna får motsvarigheter till Örtstuga
och Bytesbod med samma värden; samma fem uppgraderingar med samma namn
och värden; björnarnas former i tigrarnas färger med tigrarnas sigill
och lagfärgen kvar på detaljerna; och uppdelningen i **R1a** (tigrarna
går att spela) och **R1b** (balansen mot björnarna). Det här är R1a.
Enheternas värden var godkända sedan förut (tabellen "Tigrarna,
startvärden" i `implementation-plan.md`).

**Skärmdumpar** (frö 3): `docs/screenshots/tigrar-r1a-startskarm.png`
(1280×720: startskärmen med "Din klan: tigrar" över knappen "Glödklorna
›" och "Motståndare: björnar" över "Järnramarna ›", och texten "bygg en
Klohall och träna Glödklor"), `tigrar-r1a-bas.png` (en tigerbas med
Klohall, Kastgård, Glödhärd, Lya, Djungelgömma, Balsamhydda, Bytestält,
Fruktlund, Bambutorn, Bambuvall med Bambuport, fyra Glödklor och tre
Gnistkastare), `tigrar-r1a-klohall.png` (Klohallen markerad: "Liv
525/525" och knappen "Träna Glödklo") och `tigrar-r1a-byggmeny.png` (en
Strövares byggmeny). Startskärmen på telefon:
`tigrar-r1a-mobil-startskarm.png` (390×844),
`tigrar-r1a-liten-startskarm.png` (320×568, texten i mindre bokstäver)
och `tigrar-r1a-liggande-startskarm.png` (667×375).

**Vad som är gjort**

- **Tre enheter:** Strövare, Glödklo och Gnistkastare, med de godkända
  värdena. Pris, träningstid, synfält och allt annat är björnarnas.
- **Tretton byggnader**, en för var och en av björnarnas, med samma
  pris, byggtid, storlek och funktion och 75 % av livet.
- **Bilder:** två nya figurer (tigerarbetaren och tigerkastaren, samma
  rigg och animationer som björnarnas på tigerns kropp) och den
  tigerkrigare som fanns sedan förut, nu med gången anpassad till 2,9
  rutor/s. Tretton byggnadsatlaser i tigrarnas färger: ljus bambu,
  sandsten och bärnstensfärgade tak, med tigersigill. Mur, port och torn
  har också sina stenbilder för Stenmur och Stentorn.
- **Val av klan och motståndare på startskärmen:** två knappar som
  bläddrar, med en rubrik över var och en som säger vilket djur klanen
  är. Texten överst nämner den valda klanens kasern och soldat och
  motståndarens huvudbyggnad. Valet ligger kvar i fliken.
- **Datorspelaren spelar tigrar** utan ändring: den väljer byggnader
  efter vad de gör, bland sin egen ras.
- **Adressparametrar:** `?race=tiger` och `?enemy=tiger`.
- **Långa namn på knappar ritas mindre**, så att de stannar på knappen
  (se punkt 14 nedan).

**Avstämning mot det godkända, punkt för punkt**

| Godkänt | Utfall |
|---|---|
| Namn: Strövare, Glödklo, Gnistkastare | Gjort |
| Namn på de tretton byggnaderna (Glödhov, Djungelgömma, Klohall, Lya, Fruktlund, Fiskebrygga, Bambutorn, Glödhärd, Kastgård, Bambuvall, Bambuport, Balsamhydda, Bytestält) | Gjort |
| Strövare: 30 liv, 3,0 rutor/s, 3 i skada, samma pris | Gjort |
| Glödklo: 70 liv, 2,9 rutor/s, 13 i skada, ingen rustning, ett slag per 1,0 s | Gjort |
| Gnistkastare: 45 liv, 2,6 rutor/s, 9 per kast, räckvidd 6 | Gjort |
| Byggnader: 75 % av björnarnas liv, samma priser | Gjort. Halva poäng avrundas uppåt: Fiskebrygga, Balsamhydda och Bytestält 263 (262,5), Bambuvall 188 (187,5) |
| Motsvarigheter till Örtstuga och Bytesbod med samma värden | Gjort: Balsamhyddan läker 2 liv/s inom 4 rutor, Bytestältet byter 100 mot 50. **Min tolkning:** "samma värden" gäller det de gör och kostar; livet följer regeln 75 % som för alla tigrarnas byggnader (263 mot 350) |
| Samma fem uppgraderingar, samma namn och värden | Gjort: Glödhärden har Smedjans fem knappar, och uppgraderingarna gäller tigrarnas enheter och byggnader |
| Björnarnas former i tigrarnas färger | Gjort |
| Bambugula väggar | Gjort |
| Tegelröda tak | **Avviker:** taken är bärnstensfärgade (orange). Se punkt 1 nedan |
| Tigrarnas sigill | Gjort |
| Lagfärgen kvar på detaljerna | Gjort: nock, vimplar, baner och sköldar |
| R1a: data | Gjort |
| R1a: två nya figurer (Strövare, Gnistkastare) | Gjort |
| R1a: byggnaderna | Gjort, alla tretton |
| R1a: val av klan på startskärmen | Gjort |
| R1a: val av motståndare på startskärmen | Gjort |
| R1b: balansen, 40–60 % vinst för vardera på varje bana | **Inte gjort, det är nästa fas.** En första mätning står nedan |

**Saknas eller är inte gjort**

- **Balansen är inte inställd** (R1b). Första mätningen, två
  datorspelare på Medel, sex frön och båda sidbyten per bana: tigrarna
  vann 6 av 12 matcher på Granheden och 4 av 12 på Vindstäppen.
  Bärnstensdjungeln och Dimsjöarna är inte mätta, och målet gäller
  tolv frön.
- **Tigrarnas särdrag bakhåll finns inte** (fas R2). *Byggt i fas R2, 2026-12-25.*
- **Tigrarna har inga egna byggnadsformer**, som godkänt.
- **Ledarens namn och hemvisten syns inte i spelet**, bara klanens och
  djurets namn. Slutskärmen nämner inte klanerna.
- **Datorspelaren har ingen egen taktik som tiger.** Den spelar som
  björn med tigrarnas saker.
- **Matchen bakom startskärmen** visar de klaner som var valda när
  sidan laddades. Byter man klan syns det först när man tryckt Starta
  och sidan laddats om (som för banan).
- **Hur tigrarna känns att spela mot datorn är inte prövat av en
  människa.** Testerna visar att allt går att bygga, träna och välja.

**Sådant som det godkända inte sade, som jag har bestämt**

1. **Taken är bärnstensfärgade, inte tegelröda.** Rött är fiendens
   lagfärg, och med tegelröda tak såg den blå sidans tigerbyggnader ut
   att vara fiendens (prövat på huvudbyggnaden, förhandsbilden
   kastades). Säg till om du hellre vill ha en annan färg.
2. **Djuret står i en rubrik över knappen** ("Din klan: tigrar"), och
   klanens namn på knappen ("Glödklorna ›"). Bara "Glödklorna" säger
   inte att det är tigrar.
3. **Knapparna bläddrar** i stället för att visa alla klaner, som
   banans knapp. Med fyra raser får en rad knappar inte plats på en
   telefon.
4. **Startskärmens text krymper på små skärmar.** Klanraden tar 76 px
   till. På 320×568 och 667×375 ritas texten därför i 12–15 px i
   stället för 16, och titeln är högst en niondel av skärmens höjd. På
   1280×720, 390×844 och 844×390 är texten 16 px som förut.
5. **Valet laddar om sidan** när det skiljer sig från matchen som
   väntar, som valet av bana. Start, bilder och datorspelare byggs
   kring matchens raser.
6. **Tigrarna är egna typer i datan** (`glodklo`), skrivna som en kopia
   av björnens typ med skillnaderna utskrivna. Ändras till exempel
   priset på Ramkrigaren följer Glödklon med tills någon bestämmer
   annat.
7. **Texten "Ingen plats – bygg en Lya"** har rätt artikel ("en Lya",
   "ett Ide").
8. **"Glödklor" i flertal** på startskärmen och i Klohallens
   beskrivning.
9. **En match mellan björnar laddar inga tigerbilder.** En match med
   tigrar laddar 7,6 MB till (figurerna 6,0 MB, byggnaderna 1,6 MB).
10. **Tigrarnas figurer är en tiondel högre än björnarnas** (som
    tigerkrigaren redan var) och har egna mått för klick, livstapel och
    skugga.
11. **De skriptade testspelarna väljer nu bland sin egen ras typer.**
    Med björnar ger det samma matcher som förut, steg för steg (se
    testerna).
12. **Figurpipelinen:** en enhet som två raser delar har rasens
    skillnader (namn i spelet, fart) under `[race.tiger]` i enhetens
    fil, och en ras kan bygga en annan ras byggnadsbeskrivningar i egna
    färger (`shapes = "bear"` i `buildings/tiger/style.toml`). Björnarnas
    atlaser är inte ombyggda och är oförändrade.
13. **Sjutton gamla enhetstester och ett gammalt webbläsartest är
    ändrade**, alla för att de räknade med en enda ras eller med
    startskärmen utan klanknappar ("den enda byggnaden som skjuter",
    byggmenyns innehåll, startskärmens mått, och testet som klickar på
    enheter bakom startskärmen och ska undvika dess knappar). Inget test
    är borttaget eller avstängt.
14. **Ett långt namn på en kommandoknapp ritas mindre**, som sämst 75 %
    av storleken, på samma sätt som knappens beskrivningsrad redan
    gjorde. Jag såg på skärmdumpen att "Bygg Djungelgömma" stack ut 16
    px över knappens kant: namnet är 151 px brett och knappen har rum
    för 135 på en dator och 120 på en 320 px bred telefon. Björnarnas
    namn fick plats, så namnraden hade ingen sådan regel. Ett nytt
    webbläsartest mäter varje byggknapp för båda klanerna på tre
    skärmstorlekar.

**Ett fel som testerna fångade under arbetet**

Startskärmen visade björnarna som valda fast matchen bakom var mellan
tigrar, när sidan öppnades med tigrarna ihågkomna. **Grundorsak:**
startskärmen frågade spelets tillstånd efter raserna, men den skapas
innan matchen finns, och fick då standardrasen. Ett tryck på Starta
hade då sparat björnarna och laddat om till fel match. Nu svarar
`getRace()` och `getEnemyRace()` ur de raser matchen sattes upp med.
Två webbläsartester håller det (omladdad sida, och `?race=tiger` med
startskärm).

**Två tester som tog för lång tid med strypt processor**

I den första körningen med processorn strypt 8 gånger gick 227 av 229
tester igenom; två överskred tidsgränsen på 30 s. **Grundorsaker:**
mitt nya test för `?race=` och `?enemy=` öppnar spelet fyra gånger
(31 s strypt), och det gamla testet för Stenmur bygger först en Smedja,
en mur och en port för hand. Det senare tar 25–26 s strypt både på den
här grenen och på `main` (mätt två gånger på vardera), så det låg redan
4 s från gränsen och gick över den när hela sviten kördes; den här
fasen har inte gjort det långsammare. De två, och de två andra testerna
i `fortify.spec.ts` som bygger samma bas (22–24 s strypt), har fått
`test.slow()`, som tredubblar gränsen, på samma sätt som svitens
övriga långa tester. Inget test är avstängt.

**Mätt**

- En mot en på öppen mark vinner björnen varje spegelduell: Ramkrigare
  mot Glödklo på 7,3 s med 4 liv kvar, Ramkastare mot Gnistkastare på
  8,3 s med 15 liv kvar, Samlare mot Strövare på 13,6 s med 10 liv
  kvar. En Glödklo hinner fram till en Ramkastare och vinner på 6,7 s
  med 48 liv kvar. Tigrarnas fördel är farten, inte duellen.
- Fem matcher mellan två datorspelare som björnar (Granheden frö 1 och
  5, Dimsjöarna 2, Vindstäppen 3, Bärnstensdjungeln 4), en
  stresskörning och två skriptade matcher slutar på samma steg, med
  samma vinnare och samma kontrollsumma som på `main` före fasen.

**Tester**

- Lint utan anmärkning. Enhetstester: 1249 av 1249, varav 113 nya
  (`tigers.test.ts` 34: enheternas värden, byggnadernas motsvarigheter
  och 75 % liv, namnen, uppgraderingarna, starten, att en sida bara
  bygger och tränar sin egen ras saker, förlust av Glödhovet,
  duellerna, datorspelaren som tiger, samma match två gånger för tre
  par av raser, de skriptade spelarna som tigrar, och att björnarnas
  skriptade match är den gamla; resten för rasernas data, valet av klan
  och startskärmens text, startskärmens mått med klanraden på fem
  skärmstorlekar, de nya figurernas och byggnadernas atlaser, och de
  gamla testerna för läkning, byte, torn, murar och uppgraderingar, som
  nu går igenom båda raserna)
- Webbläsartester (Chromium): 229 av 229, varav 18 nya i
  `tests/e2e/tigers.spec.ts` (klanknapparna bläddrar och texten följer
  med; Starta med björnar startar direkt; val av tigrar laddar om till
  en tigermatch med tigrarnas bilder och ligger kvar efter omladdning;
  en datorspelare som tiger bygger tigrarnas byggnader; `?race=` och
  `?enemy=`, också med startskärm och med en okänd ras; byggmenyns tre
  flikar; en Klohall byggd och en Glödklo tränad med klick; "Ingen
  plats – bygg en Lya"; valet med finger på en telefon; startskärmen
  får plats på 320×568, 667×375 och 844×390; och varje byggknapps
  texter håller sig på knappen för båda klanerna på 1280×720, 390×844
  och 320×568). Med processorn strypt 8 gånger: 227 av 229 i den första
  körningen, och efter ändringen ovan går de två berörda filerna
  igenom, 22 av 22. Firefox och WebKit körs bara i CI.
- Bygget går igenom, och spelet startar utan konsolfel (även på
  skärmdumparnas sidor).
- Kontrollen att testerna fångar fel: med Glödklons skada ändrad till
  10, Glödhovet ändrat till att träna Samlare, startskärmens text
  ändrad till att nämna den egna huvudbyggnaden och klanknapparna
  flyttade upp över sin rubrik faller 13 av de nya enhetstesterna. Med
  regeln för långa knappnamn borttagen faller tre av de nya
  webbläsartesterna. Ändringarna är återställda.

### Fas F2: Örtstuga och Bytesbod (2026-12-24)

Användaren beställde fasen med "Ja på allt, merga och kör F2", som svar
på tre frågor efter F1: (1) merga pull request 32, (2) om datorspelaren
ska köpa Stentorn och Stenmur, där jag föreslog nej tills vidare, och
(3) värdena för de två byggnaderna. Pull request 32 är mergad.

**Min tolkning av svaret på fråga 2:** "Ja på allt" läser jag som ja
till mitt förslag, alltså att datorspelaren **inte** köper Stenmur och
Stentorn. Inget är ändrat i den. Säg till om svaret betydde att den ska
köpa dem.

**Skärmdumpar** (frö 3): `docs/screenshots/forsvar-f2-ortstuga.png`
(1280×720: en markerad Örtstuga med grön ring, fyra skadade enheter
inom ringen med grönt kors, två utanför utan) och
`forsvar-f2-bytesbod.png` (samma plats med Bytesboden markerad, dess
två knappar, och resursraden efter ett byte: 250 mat, 170 trä).
`forsvar-f2-mobil-bytesbod.png` och `forsvar-f2-mobil-meny.png`
(390×844): bodens knappar på en telefon, och fliken Försvar med fyra
byggnader och Laga i tre rader.

**Vad som är gjort**

- **Örtstugan** (110 trä, 350 liv, 2×2, 25 s, fliken Försvar): läker
  sidans skadade enheter inom 4 rutor från stugans mitt med 2 liv per
  sekund, även under strid. Flera stugor läggs inte ihop.
- **Bytesboden** (100 trä, 350 liv, 2×2, 25 s, fliken Ekonomi): två
  knappar, "Byt till mat" (100 trä ger 50 mat) och "Byt till trä" (100
  mat ger 50 trä). Bytet sker direkt.
- **Egna bilder** för båda, i tre byggstadier med skugga, byggda med
  Blender ur `tools/blender/buildings/bear/herbhut.toml` och
  `trade.toml`.
- **Gränssnittet:** en grön ring på marken runt en markerad stuga och
  när den placeras; ett grönt kors över varje enhet som läks; "Läker 2
  liv/s · Räckvidd 4" i markeringspanelen; bodens knappar med pris och
  vad de ger; rött blink i resursraden när man inte har råd att byta.
- **Mätt:** en Ramkrigare som slåss mot en annan intill stugan står 16,9
  s i stället för 13,3 s, en Ramkastare 8,5 s mot 6,1 s, en Samlare 4,9
  s mot 3,7 s. Från 1 liv till 100 tar 49,5 s.

**Avstämning mot de godkända värdena, punkt för punkt**

| Godkänt | Utfall |
|---|---|
| Örtstuga: storlek 2×2 | Gjort |
| Pris 110 trä | Gjort, dras när bygget placeras |
| Liv 350 | Gjort |
| Byggtid 25 s | Gjort (en Samlare) |
| Fliken Försvar | Gjort: fjärde knappen, före Laga |
| Läker egna enheter | Gjort: Samlare, Ramkrigare och Ramkastare |
| … inom 4 rutor | Gjort: rakt avstånd från stugans mitt till enheten, gränsen inräknad |
| … med 2 liv per sekund | Gjort: en hel poäng vart tionde steg |
| … även under strid | Gjort, och mätt (se ovan) |
| Flera stugor läggs inte ihop | Gjort: den högsta takten gäller, inte summan |
| Bytesbod: storlek 2×2 | Gjort |
| Pris 100 trä | Gjort |
| Liv 350 | Gjort |
| Byggtid 25 s | Gjort |
| Fliken Ekonomi | Gjort: femte knappen, före Laga |
| Två knappar | Gjort |
| 100 trä mot 50 mat | Gjort |
| 100 mat mot 50 trä | Gjort |
| Direkt | Gjort: samma simuleringssteg, ingen kö |

Inget i tabellen saknas.

**Sådant som värdena inte sade, som jag har bestämt**

1. **Datorspelaren bygger ingen av byggnaderna och byter inte.** Ett
   nytt påstående i `ai.test.ts` håller det så. Fem hela matcher mellan
   två datorspelare (Granheden frö 1 och 5, Dimsjöarna 2, Vindstäppen 3,
   Bärnstensdjungeln 4) och en stresskörning slutar på samma steg, med
   samma vinnare och samma kontrollsumma som före fasen. **Hur mycket
   Örtstugan hjälper en spelare mot datorn är inte mätt**: balanstestet
   spelar dator mot dator. **Öppen fråga till användaren**, tillsammans
   med fråga 2 ovan.
2. **Läkningen ges på samma steg för alla enheter** (vart tionde steg),
   inte räknat från när enheten klev in i ringen. Första poängen kan
   alltså dröja upp till en halv sekund. Det sparar ett fält per enhet
   i tillståndet.
3. **Synfält 5 rutor** för båda, som Visthus och Smedja. Rustning 0,
   ingen befolkningsplats. Värdena sade inget om det.
4. **Läkningen kostar ingenting** och har ingen gräns för antalet
   enheter. Byggnader läks inte (de lagas av Samlare).
5. **En kapitulerad enhet läks inte**, och en enhet som besegras intill
   stugan kapitulerar som vanligt: läkningen körs efter kapitulationen
   i varje steg.
6. **Korset visas också över fiendens enheter** när de läks av fiendens
   stuga och är i sikte. Det avslöjar inget som spelaren inte redan
   ser, eftersom stugan och enheten syns.
7. **Bytet har ingen väntetid och ingen gräns.** Kursen är fast och
   flera bodar ändrar den inte. Knapparna gråas inte ut när man inte
   har råd; de blinkar resursen röd, som övriga knappar.
8. **Boden är ingen avlämningsplats** och lagrar inget.
9. **Ringen runt stugan är grön**, tornets är gul, så att de inte
   blandas ihop. Båda väljs nu på ett ställe (`reachRing`); de två
   vyerna som ritar ringen ändrades för det, men inget annat i dem.
10. **Fyra gamla enhetstester och två gamla webbläsartestpåståenden är
    ändrade**, alla för att de räknade upp byggmenyns knappar eller
    "alla slags order". Inget test är borttaget eller avstängt.
11. **De skriptade determinismmatcherna** har fått en Bytesbod och en
    Örtstuga från start och ger order om byten (102 respektive 84
    genomförda byten på 9 600 steg), så deras kontrollsummor är andra
    än förut. De jämförs bara med sig själva.
12. **Steglistan i `architecture.md` är rättad** så att den stämmer med
    `tick.ts`; den saknade fyra steg från tidigare faser.
13. **Lint fångade ett fel hos mig under arbetet:** läkningens avstånd
    var skrivet med `Math.hypot`, som inte får användas i simuleringen
    (webbläsare får avrunda den olika). Det är bytt mot simuleringens
    egen `length`. Regeln från fas M0 gjorde alltså sitt jobb.
14. **Tigrarna (R1):** de nya byggnaderna hör till björnarna
    (`RACES.bear.buildings`). Om tigrarna ska ha egna motsvarigheter
    avgörs i R1; förmågorna `heals` och `trades` är inte bundna till
    björnarnas typer.

**Tester**

- Lint utan anmärkning. Enhetstester: 1136 av 1136, varav 43 nya
  (`healing.test.ts` 16: värdena, takten, räckvidden med gränsen, taket
  vid fullt liv, alla enhetsslag, inte fienden, inte en halvbyggd
  stuga, två stugor, kapitulerade, läkning under strid, hela poäng;
  `trading.test.ts` 11: värdena, båda hållen, upprepade byten, för lite
  av det man betalar med, andra sidan, ofärdig bod och andra byggnader,
  ogiltiga resurser, `checkCommand`, riven bod; resten för bodens
  knappar, markeringspanelens texter, de nya bilderna i atlaserna, att
  varje byggnadstyp har bilder, ringens val och färg, och panelens mått
  med sex knappar på en telefon)
- Webbläsartester (Chromium): 211 av 211, varav 5 nya i
  `tests/e2e/herbs-trade.spec.ts` (Örtstugan byggd med klick från
  fliken Försvar, med pris, bild, text och ring; läkningen av en skadad
  enhet intill och inte av en längre bort, med korset; Bytesboden byggd
  från fliken Ekonomi och två byten med knapparna; ett nekat byte med
  rött blink; byggmenyn och bodens knappar på en telefon), och 211 av
  211 med processorn strypt 8 gånger. Firefox och WebKit körs bara i
  CI.
- Bygget går igenom, och spelet startar utan konsolfel (även på
  skärmdumparnas fyra sidor).
- Kontrollen att testerna fångar fel: med läkningen ändrad till att
  lägga ihop stugorna, och bytet ändrat till att dra 50 i stället för
  100, faller sex av de nya enhetstesterna. Ändringarna är återställda.

### Fas F1: Stenmur och Stentorn (2026-12-24)

Användaren beställde försvarsfasen med "Ja på allt, merga och kör
försvarsfasen", som svar på förslaget med fyra delar: Stenmur, Stentorn,
Örtstuga och Bytesbod. Jag har delat fasen i två, så att varje del får
sin egen pull request och sin egen avstämning: **F1** är de två
uppgraderingarna, **F2** de två byggnaderna. Det här är F1.

**Skärmdumpar:** `docs/screenshots/forsvar-f1-fore.png` (en mur i
vinkel med två portar och ett torn, av trä) och `forsvar-f1.png` (samma
bygge efter båda uppgraderingarna, med tornet markerat: "Liv 800/800 ·
Skada 12 · Räckvidd 7" och ringen för räckvidden), båda 1280×720, frö 3.
`forsvar-f1-mobil.png` (390×844): Smedjans panel med fem knappar i tre
rader, Stenmur under arbete och "Mu" i kön.

**Vad som är gjort**

- **Två uppgraderingar till i Smedjan**, i samma kö och med samma regler
  som de tre förut (pris vid beställning, avbryt ger priset tillbaka, en
  åt gången av samma slag). De har en nivå var.
- **Stenmur** (150 mat, 200 trä, 60 s): alla sidans palissader och
  portar får dubbelt liv (250 → 500, 400 → 800) och 2 i rustning.
- **Stentorn** (100 mat, 150 trä, 50 s): alla sidans vakttorn får 800
  liv (från 500), 12 i skada (från 9) och 7 rutors räckvidd (från 6).
- **Byggnader som redan står byggs om** när uppgraderingen blir klar och
  behåller sin andel av livet; de som byggs efteråt är av sten från
  första stund. Priset för nya delar är oförändrat.
- **Bilder i sten** för mur (tre varianter), port (två) och torn, i tre
  byggstadier var med skugga: 24 nya bilder, byggda med Blender ur
  samma beskrivningar som träversionerna. Bilden som visas när en del
  placeras är också av sten.
- **Gränssnittet:** knapparna med pris och vad de ger, "Mu" och "To" i
  kön, "Stenmur är klar", tornets nya värden och ring, och "Rustning 2"
  på en egen stenmur.

**Avstämning mot det godkända förslaget, punkt för punkt**

| Förslaget | Utfall |
|---|---|
| Stenmur: uppgradering i Smedjan | Gjort |
| 150 mat, 200 trä, 60 s | Gjort, `UPGRADE_DEFS.stoneWalls` |
| Alla sidans palissader och portar får dubbelt liv | Gjort: 250 → 500 och 400 → 800 |
| … och 2 i rustning | Gjort: dras från slag, kast och pilar; minst 1 kvar |
| … och ritas i sten | Gjort, även under bygget och vid placering |
| Stentorn: uppgradering i Smedjan | Gjort |
| 100 mat, 150 trä, 50 s | Gjort, `UPGRADE_DEFS.stoneTowers` |
| Vakttorn får 800 liv | Gjort (`hpFactor` 1,6) |
| … räckvidd 7 | Gjort (+1) |
| … skada 12 | Gjort (+3) |
| Ingen ny resurs | Gjort: mat och trä |
| Örtstuga | **Inte gjort**: fas F2 |
| Bytesbod | **Inte gjort**: fas F2 |

**Avvikelser och sådant som förslaget inte sade, som jag har bestämt**

1. **Fasen är delad i F1 och F2.** Örtstugan och Bytesboden är inte
   byggda. De saknar dessutom pris, liv, storlek och byggtid i
   förslaget; de värdena behöver godkännas innan F2 byggs.
2. **Datorspelaren köper inte uppgraderingarna.** Den bygger inga murar,
   och Stentorn hade ändrat balansen mot den. Fem hela matcher mellan
   två datorspelare (Granheden frö 1 och 5, Dimsjöarna 2, Vindstäppen 3,
   Bärnstensdjungeln 4) slutar på samma steg, med samma vinnare och
   samma kontrollsumma som före fasen, när det nya fältet `maxHp` och de
   två nya nivåerna räknas bort. **Öppen fråga till användaren.**
3. **Skadade byggnader behåller sin andel av livet**, de blir inte hela.
   Förslaget sade inget om det.
4. **Tornets ritade höjd är oförändrad**, och stenporten är lika hög som
   träporten. Stenen syns i material och tinnar, inte i storlek.
5. **En hel lagning kostar detsamma som förut** (hälften av byggpriset),
   så en stenmur är billigare att laga per liv. Förslaget sade inget om
   lagning.
6. **Rustningen syns bara på egna murar** i markeringspanelen, på samma
   sätt som ett fiendetorns värden inte visas.
7. **Fienden ser att muren är av sten**, eftersom utseendet följer
   ägarens uppgradering.
8. **En för lång beskrivning på en knapp ritas mindre.** "+60 % liv, +3
   skada, +1 räckvidd" stack ut utanför knappen på en telefon; raden
   förminskas nu så att den ryms (som minst till 75 %). Det gäller alla
   knappars tredje rad, och syns på skärmdumpen från telefonen.
9. **Sex gamla enhetstester och tre gamla webbläsartestpåståenden är
   ändrade**, alla för att de räknade upp "exakt tre uppgraderingar"
   eller "tolv bilder i muratlasen". Inget test är borttaget eller
   avstängt.
10. **Skriptade determinismmatcher väljer bland alla fem
    uppgraderingarna** (`testOrders.ts`), så deras kontrollsummor är
    andra än förut. De jämförs bara med sig själva.
11. **Tigrarna (R1) måste lösa uppgraderingar per ras**: `UPGRADE_DEFS`
    nämner björnarnas enheter och byggnader vid namn. Det är inte nytt i
    den här fasen, men den lade till tre namn.

**Tester**

- Lint utan anmärkning. Enhetstester: 1093 av 1093, varav 40 nya
  (`fortify.test.ts` 20: värdena, ombyggnaden av färdiga, skadade och
  halvbyggda byggnader, rustningen, tornets räckvidd och skada, lagning,
  andra sidan och andra byggnader orörda, datorspelarens lista; resten
  för bildvalet `lookVariant`, stenbilderna i atlaserna, markeringspanelen,
  knapparnas text, köns bokstäver och panelens mått på en telefon).
- Webbläsartester (Chromium): 206 av 206, varav 4 nya i
  `tests/e2e/fortify.spec.ts` (Stenmur från knapptryck till stenbilder
  och ny del; bilden vid placering; Stentorn med skott på 7 rutors håll;
  Smedjans fem knappar på en telefon), och 206 av 206 med processorn
  strypt 8 gånger. Firefox och WebKit körs bara i CI.
- Bygget går igenom, och spelet startar utan konsolfel.
- Kontrollen att testerna fångar fel: med rustningen satt till 0 i data
  faller fyra av de nya enhetstesterna.

### Fas R0: rasbegreppet (2026-12-24)

Användaren beställde fasen med "Ja på allt, merga och kör R0". Planens
rad för fasen: "Rasbegreppet: `src/data/races.ts` säger vilka enheter,
byggnader och vilken start en ras har; varje sida har en ras; byggmeny,
datorspelare och bilder går efter den. Bara björnar finns." Inget ska
synas för spelaren.

**Skärmdump:** `docs/screenshots/raser-r0.png`: datorspelarens bas efter
4 minuter och 40 sekunder (frö 3, krigsdimman av), byggd ur björnarnas
lista: Storide, fem Iden, Krigshall, Visthus och Kastbana. Bilden ska
se ut som före fasen; det är poängen.

**Vad som är gjort**

- **Raserna som data** (`src/data/races.ts`): `RACES.bear` räknar upp
  björnarnas tre enheter och elva byggnader och pekar ut deras start
  (`START_CONFIG`, oförändrad: Storide, tre Samlare, 200 mat och 100
  trä).
- **Varje sida har en ras** (`PlayerState.race`). `createGame` tar
  `options.races`; utan den är alla björnar.
- **Starten går efter rasen:** huvudbyggnad, startenheter och
  startresurser läses ur sidans ras, inte ur en gemensam inställning.
- **Vinstregeln går efter rasen:** den som förlorar sin ras
  huvudbyggnad har förlorat (`isMainBuilding`).
- **Datorspelaren går efter rasen:** den väljer husrum, kasern,
  kastbana, förråd, fiskehytta, odling, torn och smedja bland sin ras
  byggnader, och anfaller motståndarens huvudbyggnad enligt
  motståndarens ras.
- **Bilderna går efter rasen:** spelet laddar och färgar bara bilderna
  för de typer som matchens raser har.
- **Stresskörningen** (`?stress=N`) ger varje sida enheter ur dess ras.

**Avstämning mot planen, punkt för punkt**

| Planen | Utfall |
|---|---|
| `src/data/races.ts` säger vilka enheter en ras har | Gjort: `RACES[ras].units` |
| … vilka byggnader | Gjort: `RACES[ras].buildings` |
| … och vilken start | Gjort: `RACES[ras].start` |
| Varje sida har en ras | Gjort: `PlayerState.race`, satt i `createGame` |
| Byggmenyn går efter den | **Avviker i utförandet**, se punkt 1 nedan |
| Datorspelaren går efter den | Gjort, se ovan |
| Bilderna går efter den | **Delvis**, se punkt 2 nedan |
| Bara björnar finns | Ja. Rasen går inte att välja, varken i adressen eller på skärmen |
| Syns inte för spelaren | Stämmer: alla 199 tidigare webbläsartester och alla tidigare enhetstester går igenom utan ändring |

**Avviker från planen eller saknas**

1. **Byggmenyn har inget eget urval per ras.** Den visar som förut vad
   den markerade enheten kan bygga, och träningsmenyn vad den markerade
   byggnaden tränar. I stället kontrollerar ett test
   (`src/data/races.test.ts`) att en ras enheter bara bygger rasens
   byggnader och att rasens byggnader bara tränar rasens enheter. Menyn
   följer alltså rasen, men genom datat och inte genom ett filter i
   menyn. Följden: spelet hindrar inte en order om att bygga något
   utanför rasen, om datat skulle tillåta det; det är testet som håller
   datat rätt.
2. **Vilken bild en typ har står kvar per typ**, i `CHARACTERS` och
   `BUILDING_ART`. Det som går efter rasen är vilka bilder som laddas.
   Eftersom en typ hör till en enda ras blir det samma sak, men det
   finns ingen tabell "ras → bilder".
3. **En sida kan inte byta ras efter att spelet har skapats.** Det finns
   ingen motsvarighet till `setDifficulty`. Valet på startskärmen
   (fas R1) får ladda om sidan, som bytet av bana gör.
4. **`toRaceName` används inte av något än.** Rasen läses inte ur
   adressen; `main.ts` ger alltid två björnar.
5. **Testhjälpen `src/sim/testOrders.ts` går fortfarande igenom alla
   typer som finns**, inte en ras. Med en ras är det samma sak. Den
   behöver gå efter ras när tigrarna kommer; jag lät den vara, eftersom
   en ändring av ordningen i dess listor ändrar de matcher som
   determinismtesterna spelar.
6. **Raserna i testerna är påhittade.** Eftersom bara björnarna finns
   prövas "sidorna har olika ras" med två raser som testet själv lägger
   in, satta samman av björnarnas enheter och byggnader. Att en riktig
   andra ras fungerar med egna figurer och egna värden är inte prövat.
7. **Ingen tigerbild laddas eller används**, fast en tigerfigur finns i
   `assets/`.
8. **Uppgraderingarna hör inte till någon ras.** `UPGRADE_DEFS` pekar ut
   björnarnas enheter vid namn (`units: ['ramkrigare', …]`), och
   `PlayerState.upgrades` har alla uppgraderingar för alla sidor. Det
   stämmer så länge alla är björnar. I fas R1 måste tigrarnas enheter
   läggas till där, eller uppgraderingarna räknas upp per ras.

**Tester**

- `src/data/races.test.ts` (8): raserna hänger ihop, se punkt 1.
- `src/sim/races.test.ts` (8): utan `races` är spelet det det var (samma
  kontrollsumma); rasen ingår i kontrollsumman; varje sida får sin ras
  start, åt båda håll; en sida kan ha en annan huvudbyggnad; bara den
  egna rasens huvudbyggnad avgör matchen; datorspelaren river
  motståndarens huvudbyggnad även när den är ett Visthus; en
  datorspelare vars ras saknar kastare, torn och smedja bygger och
  tränar ingen av dem på tolv minuter (testet faller om datorspelaren
  letar bland alla byggnader, prövat); stressenheter per ras.
- `tests/e2e/races.spec.ts` (3): båda sidor är björnar med rasens
  start och inga konsolfel; allt ritas från björnarnas bilder i sidans
  färg; byggmenyn har björnarnas tio byggbara byggnader och inga andra.
- **Jämförelse före och efter, inte ett test i repot:** fem hela
  matcher mellan två datorspelare (Granheden frö 1 och 5, Dimsjöarna
  2, Vindstäppen 3, Bärnstensdjungeln 4) och en stresskörning med 60
  soldater spelades på `main` före fasen och på den här grenen. Alla
  sex slutar på samma steg med samma kontrollsumma, när fältet `race`
  lämnas utanför summan. Fasen ändrar alltså inte hur en match går.
  Listan över björnarnas byggnader står i samma ordning som
  `BUILDING_DEFS`; det spelar roll, eftersom datorspelaren tar den
  första byggnad som passar.
- **Två av de tre webbläsartesterna föll första gången, av fel i
  testerna:** det ena läste spelets tillstånd medan klockan gick, så
  datorspelaren hade hunnit lägga ut ett Ide (det håller nu matchen
  bakom startskärmen), och det andra räknade knappen "Laga" som en
  byggnad.
- **Sex bantester föll i första körningen av hela sviten, av en
  ändring jag sedan tog bort:** jag hade lagt sidornas raser i
  testgränssnittets `getMatch()`, och de testerna jämför det svaret
  exakt. Rasen går redan att läsa ur `getState()`, så tillägget togs
  bort i stället för att sex gamla tester ändrades.

### Fas B1: fyra banor (2026-12-24)

Användaren godkände förslaget "fler banor och fler raser" med "Ja på
allt, börja med banorna". Det här är förslagets första fas.

**Skärmdumpar:** `docs/screenshots/banor-fyra.png` (de fyra banorna
uppifrån, samma frö), `banor-startskarm.png` (banvalet),
`banor-telefon.png`, `banor-telefon-liggande.png` och
`banor-slutskarm.png` ("Vindstäppen · karta 48213" och "Samma karta").

**Vad som är gjort**

- **Fyra banor som data** (`src/data/maps.ts`): Granheden (kartan som
  fanns), Vindstäppen, Bärnstensdjungeln och Dimsjöarna. En bana är en
  uppsättning värden för kartgeneratorn. Generatorn och simuleringen är
  oförändrade.
- **Val av bana på startskärmen:** en knapp mellan texten och nivåerna
  som visar banans namn och några ord om den, och bläddrar till nästa
  vid tryck. Valet minns som nivån, så länge fliken är öppen.
- **Ny karta varje match:** utan `?seed=N` lottas fröet mellan 1 och
  99 999. Slutskärmen visar banan och kartans nummer, och knappen
  "Samma karta" spelar om den. `?map=<namn>&seed=N` öppnar en bestämd
  karta, också utan testläge.
- **Rättvisetestet körs på varje bana** (40 frön × 4 banor), och
  **balanstestet** spelar tre matcher mellan två datorspelare på var och
  en av de nya banorna, inom 10–25 minuter.
- Testgränssnittet: `getMatch()` (bana och frö), `getStartScreen().map`,
  `getOutcome().detail` och `.sameMap`.

**Mätt** (värdena och tabellerna står i speldesigndokumentet, avsnitt 9)

- Generatorn hittar en godkänd karta för alla 40 frön på alla fyra
  banor; reservkartan med bara startresurser används aldrig.
- Två datorspelare på Medel, tolv frön per bana: Granheden 13–26
  minuter (sida 0 vinner 5 av 12), Vindstäppen 13–25 (9 av 12; över
  arton frön 11 av 18, 13–27 minuter), Bärnstensdjungeln 11–17 (5 av
  12), Dimsjöarna 14–21 (8 av 12). Sammanlagt vinner sida 0 i 27 av 48.
- Nivåerna håller på de nya banorna, fyra frön per bana: Medel slår
  Nybörjare i 12 av 12, Proffs slår Medel i 11 av 12.
- Mot en motståndare som bara försvarar sig fortsätter vågorna att växa
  i 45 minuter på alla banor (16–22 soldater i de sista).

**Avstämning mot planen, punkt för punkt**

| Planen (fas B1) | Utfall |
|---|---|
| Fyra banor som data | Gjort. Två banor har andra värden än de godkända, se avvikelserna |
| Val av bana på startskärmen | Gjort, som en knapp som bläddrar |
| Ny karta varje match: fröet slumpas utan `?seed=N` | Gjort. I testläge lottas inget, se avvikelserna |
| Fröet visas på skärmen så att en karta kan spelas om | Gjort på slutskärmen, med knappen "Samma karta". Inte under matchen, se nedan |
| Rättvisetestet körs på varje bana | Gjort: 40 frön per bana |
| Balanstestet körs på varje bana | Gjort med tre frön per bana i testsviten; tolv per bana är mätta för hand |

**Avvikelser och sådant som saknas**

1. **Vindstäppen har 8 dungar om 10–18 träd, inte 4 om 8–14** som i det
   godkända förslaget. Grundorsak: med de godkända värdena (114 träd på
   hela kartan) hade två datorspelare huggit ned varenda träd efter 36
   minuter, och sedan kunde ingen träna en soldat: båda satt med över
   5 000 mat och inget trä. Med 248 träd finns omkring 95 kvar efter 45
   minuter. Banan har därmed knappt hälften av Granhedens trä, inte en
   fjärdedel som förslaget sade.
2. **Dimsjöarna har 7 sjöar om 30–55 rutor, inte 6 om 12–30.** Med de
   godkända värdena blev vattnet 268 rutor, 6,5 % av kartan: några
   dammar, inga näs. Nu är det 616 rutor, 15 %.
3. **Storleken på klippor och på sjöarna på Vindstäppen och i
   Bärnstensdjungeln** stod inte i förslaget, bara antalen. Jag valde
   klippor om 3–6 rutor och sjöar om 8–14.
4. **Kartans nummer syns bara på slutskärmen**, inte under matchen eller
   på startskärmen, och det finns inget fält att skriva in ett nummer i.
   En bestämd karta öppnas med "Samma karta" eller med adressen
   (`?map=vindstappen&seed=48213`).
5. **Byte av bana på startskärmen laddar om sidan** när "Starta" trycks,
   eftersom spelet är skapat innan startskärmen visas. Laddningsbalken
   syns en gång till.
6. **I testläge (`?test=1`) lottas inget frö**: utan `?seed=N` är det
   frö 1, som förut, så att alla befintliga webbläsartester ser samma
   karta. Att lotten dras prövas i stället i ett enhetstest av
   `chooseSeed`. Ett enda webbläsartest laddar spelet med ett lottat
   frö (`phase1-map-camera.spec.ts`, utanför testläge), och det ser
   bara att sidan startar utan konsolfel.
7. **Balanstestet i sviten spelar tre frön per bana**, inte tolv; tolv
   skulle lägga omkring tio minuter på varje testkörning.
8. **Datorspelaren spelar likadant på alla banor.** Förslaget sade att
   fisket bär ekonomin på Dimsjöarna; det är inte mätt, och inget i
   datorspelaren gör att den fiskar mer där.
9. **Träd växer inte tillbaka.** På Vindstäppen och Dimsjöarna finns
   60–100 träd kvar efter 45 minuter mellan två fulla ekonomier. En
   match på en dryg timme där kan ta slut på träet, och då kan ingen
   träna soldater. Det gäller i princip alla banor men är långt borta
   på de två andra.
10. **Banorna ser likadana ut** i träd, klippor och gräs, som förslaget
    sade. Det finns ingen bild av banan på startskärmen, bara några ord.
11. **Sida 0 vann 9 av 12 på Vindstäppen** (11 av 18 över fler frön). På
    de andra banorna 5, 5 och 8 av 12. Kartorna är speglade, så det
    finns ingen skillnad i läge att förklara det med; jag har inte
    undersökt om det är slump.
12. **Ett befintligt webbläsartest är ändrat**
    (`phase10-touch-start.spec.ts`, "the match waits behind the start
    screen"). Det klickade på en egen enhet bakom startskärmen för att
    visa att inget går att markera. Enheterna ligger nu under banknappen,
    så klicket bytte bana och "Starta" laddade om sidan. Testet klickar
    nu bara på enheter som inte ligger under en knapp, och drar dessutom
    en ruta över alla enheter från en plats utan knapp.
13. Inte gjort, och inte del av fasen: rasbegreppet (R0), tigrarna (R1),
    egna bilder per bana och andra kartstorlekar (B2).

**Tester**

- Lint: utan anmärkning.
- Vitest: 1 037 av 1 037 i 50 filer (990 i 47 före fasen). Nya filer:
  `src/data/maps.test.ts`, `src/sim/map/maps.test.ts` och
  `src/render/matchSetup.test.ts`; rättvisetestet och balanstestet går
  nu över alla banor, och layouttesterna prövar banknappen och
  slutskärmens andra knapp.
- Bygget: utan fel.
- Playwright (Chromium): 199 av 199 (190 före fasen), utan konsolfel.
  Nya: `tests/e2e/maps.spec.ts`, nio tester.
- Playwright med åtta gånger långsammare processor
  (`E2E_CPU_THROTTLE=8`): 199 av 199.
- Firefox och WebKit körs bara i CI (determinismtesterna).
- **Första CI-körningen blev röd** på ett enda test: rättvisetestet för
  Dimsjöarna tog 5,9 s mot Vitests gräns på 5 s. Grundorsak: varje banas
  första test bygger 40 kartor och letar hyttplatser på var och en, och
  Dimsjöarna har mest strand (3,2 s lokalt, knappt dubbelt så länge i
  CI). Testet hängde sig inte och inget var fel i spelet. Filen har nu
  en tidsgräns på 60 s, som de andra långa testfilerna har sina.
- **Andra CI-körningen blev grön, men två webbläsartester behövde ett
  andra försök.** Båda hade en riktig orsak i den här fasen:
  - `phase8-fog.spec.ts`, "?fog=0 has no effect outside test mode",
    jämför en bild utanför testläge med en i testläge. Utanför testläge
    lottas nu kartan, så bilderna var av olika kartor och skilde sig
    med 3,3 % mot gränsen 3 %. Testet ger nu fröet (`?fog=0&seed=1`).
  - Det nya testet i `maps.spec.ts`, "the same seed gives the same
    match", läste kontrollsumman medan klockan gick, alltså vid det steg
    varje körning råkat hinna till. Det var testet som var fel, inte
    spelet: nu står matchen bakom startskärmen och läses efter exakt
    600 steg.
  Båda går igenom fyra gånger av fyra med åtta gånger långsammare
  processor.

### Multiplayer, prestandafasen: 400 enheter (2026-11-18)

Fas M2 (pull request 28) mergades först, efter grönt CI. Användaren
svarade "Merge och 2 enligt rekommendation": prestandafasen görs nu,
utan att vänta på mätningen med `?stress=400` på telefon och Raspberry
Pi, som inte är gjord.

**Skärmdumpar:** inga. Fasen ändrar inget som syns, bara hur lång tid
ett steg tar. Räknaren från `?stress=400` visar det.

**Mätt före och efter** (ett steg utan ritning, 400 enheter, samma
maskin och samma körning: Intel Xeon 2,3 GHz, en kärna; budgeten är 50
ms)

| Läge | Före | Efter | Dyrast efteråt |
|---|---|---|---|
| Stillastående | 2,2 ms | 0,7 ms | Sikten 46 %, kollisionen 31 % |
| Samlande | 3,2 ms, längst 9 | 1,6 ms, längst 6 | Samlandet 44 % |
| Strid, arméerna möts på mitten | 5,1 ms, längst 30 | 3,2 ms, längst 10 | Striden 81 % |
| Strid, var enhet får eget mål i samma steg: jakten | 21,4 ms, längst 232 | 6,1 ms, längst 14 | Striden 82 % |
| ... och själva striden | 8,7 ms, längst 141 | 4,1 ms, längst 26 | Striden 83 % |
| Hundra små samlarorder i ett steg | 253 ms | 93 ms | |
| En förflyttningsorder för 200 enheter | 23 ms | 21 ms | Oförändrad, se nedan |

Med 100 och 200 enheter efteråt: stillastående 0,2 och 0,4 ms; strid på
mitten 0,7 och 1,5 ms; det värsta fallet 1,3 och 2,7 ms, längst 10 och
12.

Siffrorna "före" är mätta om i dag och är högre än i undersökningen
(232 ms mot 163), eftersom maskinen var långsammare den här gången.
Före och efter är mätta i samma körning.

**Vad profileringen visade**

Planen antog att vägsökningen var det dyra. Den var det, men inte själva
vägen:

| Del av en vägsökning till ett mål | Tid |
|---|---|
| Vart enheten kan nå: en genomsökning av hela kartan | 0,32 ms |
| Själva vägen (A*) | 0,04 ms |
| Vilka rutor andra står på eller är på väg till | 0,01 ms |
| Hela sökningen | 0,41 ms |

Fyra femtedelar av tiden gick alltså åt till att för varje enhet räkna
ut samma sak: vilka rutor som hänger ihop med varandra.

**Avstämning mot planen**

| Åtgärd i planen | Status | Kommentar |
|---|---|---|
| P1. Sprid ut omsökningen: olika steg efter id, och högst ett bestämt antal per steg | Klar, på annat sätt | Högst 40 per steg, de som väntat längst först. Ingen förskjutning efter id: taket sprider ut dem ändå |
| P2. Sök inte om när målet står kvar och vägen är fri | Klar | |
| P3. Räkna om sikten bara för enheter som bytt ruta, eller vartannat steg | Klar, på annat sätt | Sikten räknas om varje steg som förut, men en rad i taget i stället för en ruta i taget. Exakt samma resultat |
| P4. Räkna ut kartans hinder en gång per steg | Inte gjord | Hindren kostar 0,09 ms. Det som gjorde en order dyr var nåbarheten; se nedan |
| (Inte i planen) Nåbarheten räknas ut en gång per karta | Klar | Den största vinsten, och den ändrar inget i spelet |

**Vad som gjordes**

- **Regioner** (`reachableTiles` i `astar.ts`): en öppen ruta når precis
  de rutor som ligger i samma region. En kartas regioner räknas ut första
  gången någon frågar, och svaret delas av alla som frågar från samma
  region. Från en ruta som inte är öppen söks det som förut. **Ändrar
  inget i spelet**: testet jämför med den gamla sökningen från varje ruta
  på sex kartor.
- **Sikten** (`updateVisibility`): varje sidas sikt ritas först in i en
  lista av märken, en rad rutor i taget, och skrivs sedan in i vad sidan
  vet. 2,7 ms blev 0,3. **Ändrar inget i spelet**: testet jämför med det
  gamla sättet genom tre hela matcher.
- **Högst 40 sökningar per steg** (`seekPaths`,
  `COMBAT_CONFIG.searchesPerStep`): enheter som vill söka väg till sitt
  mål samlas under steget och får söka i turordning, de som väntat längst
  först. Resten väntar till nästa steg med den väg de har. **Ändrar
  spelet**: en enhet kan få sin väg upp till ett par steg senare, och
  med fler än 400 som jagar samtidigt mer sällan än två gånger i
  sekunden.
- **Behåll vägen** (`isDueToSeek`, `AttackTask.aim`): en enhet på väg
  mot ett mål som står kvar på samma ruta, utan något nytt i vägen,
  söker inte om. **Ändrar spelet**: enheten väljer inte längre en ny
  plats vid målet varje halvsekund, utan först när den kommer fram och
  platsen är tagen.

**Vad mätningen betyder för en långsammare enhet**

Jag har fortfarande inget mått på hur mycket långsammare en telefon
eller en Raspberry Pi är. Räknat på en enhet som är fyra respektive
åtta gånger långsammare än testmaskinen, med 400 enheter:

| Läge | 4 gånger långsammare | 8 gånger långsammare |
|---|---|---|
| Stillastående | 3 ms (5 % av budgeten) | 5 ms (11 %) |
| Samlande | 6 ms (12 %) | 12 ms (25 %) |
| Strid på mitten | 13 ms (25 %), längst 40 | 25 ms (51 %), längst 80 |
| Värsta fallet, jakten | 25 ms (49 %), längst 57 | 49 ms (98 %), längst 115 |

Det är en uträkning, inte en mätning. Ritningen tillkommer.

**Saknas eller avviker**

- **P4 är inte gjord.** Kartans hinder kostar 0,09 ms att räkna ut. En
  order kostar fortfarande omkring 0,5 ms extra, eftersom varje order
  räknar ut sina egna hinder och regioner: en samlarorder för fyra tar
  1,1 ms (förut 3,3). En människa ger några order i sekunden, så det
  märks inte; hundra order i samma steg tar 93 ms.
- **En förflyttningsorder för 200 enheter tar fortfarande 21 ms.** Den
  söker en väg per enhet i samma steg. Det är åtgärd P7 i planen
  (gruppförflyttning), som inte ingick. På en fyra gånger långsammare
  enhet blir det ett hack på 85 ms när ordern utförs.
- **Matcherna går annorlunda än före fasen**, eftersom två av
  åtgärderna ändrar när en enhet söker väg. Mätt i matcher
  utan webbläsare, samma frön före och efter:

  | Matcher | Före | Efter |
  |---|---|---|
  | Medel mot Medel, tolv frön: sida 0 vinner | 7 av 12 | 5 av 12 |
  | ... matchens längd, medel | 18,0 min | 17,7 min |
  | ... kortast och längst | 13,7 och 24,3 min | 13,2 och 26,2 min |
  | ... avgjorda inom 20 minuter | 8 av 12 | 10 av 12 |
  | Medel mot Nybörjare, fyra frön från båda sidor: Medel vinner | 8 av 8 | 8 av 8 |
  | Proffs mot Medel, fyra frön från båda sidor: Proffs vinner | 7 av 8 | 8 av 8 |
  | Medel anfaller en sida som aldrig anfaller, frö 1: vågornas storlek | 4 till 20 på 36 min | 4 till 21 på 36 min |
  | ... frö 2: anfallaren vinner efter | 34,9 min | 22,6 min |

  Vinnaren är en annan i fyra av de tolv matcherna mellan två
  Medel. **En av dem (frö 4) tar nu 26,2 minuter**, längre än de 10–25
  som användaren godkände för balanstestet. Testet spelar frö 1–3 och
  går igenom oförändrat; kommentaren i det sa "alla inom 25" och är
  rättad. Nivåerna står i samma ordning som förut.
- **Fler än 400 som jagar samtidigt får vänta.** Med 500 får var enhet
  sin tur var trettonde steg i stället för var tionde.
- **Sökningarna görs sist i stridssteget**, inte när enheten står på tur
  i listan. Det påverkar vilka platser som är lediga när en enhet väljer.
- **En enhet på väg mot en byggnad eller en stillastående fiende byter
  inte plats under vägen** om någon annan hinner före till platsen. Den
  söker om när den kommer fram.
- **Stridens egna kostnader är kvar.** Av ett stridssteg går ungefär
  hälften till att varje enhet letar upp sitt mål i listan över alla och
  ser efter om någon annan står på dess ruta. Det är åtgärderna P5 och
  P6 i planen, som skulle göras bara om mätningen visar att det behövs.
- **Nåbarheten räknas ut en gång per karta, och en karta lever ett steg
  eller en order.** Den sparas inte mellan steg.
- **Regionerna sparas på kartan över hindren** (`PathGrid.regions`). Den
  som ändrar en sådan karta efter att ha frågat måste ta bort dem. Ingen
  kod gör det i dag; kommentaren säger det.

**Inte kontrollerat**

- **Stegtiden på en telefon och på en Raspberry Pi.** Det är fortfarande
  användarens mätning med `?stress=400` som avgör om det räcker.
- **Ritningens kostnad** med 400 enheter på en riktig enhet.
- **Hur ändringarna känns att spela mot.** Soldater som får sin väg ett
  par steg senare och som inte byter plats under vägen är prövade i
  tester, inte av en människa.

**Testresultat**

- Vitest: 990 av 990 (47 filer)
- Playwright: 190 av 190 i Chromium (5,9 min), och 190 av 190 med åtta
  gånger långsammare processor (20,9 min). Firefox och WebKit körs i CI
- Lint och typkontroll utan anmärkning. Inga konsolfel.
- Längre körning för hand efter ändringen, eftersom matcherna går
  annorlunda: determinismtestet med sex frön och 30 minuter per match
  (tolv matcher, över 365 000 steg, samma kontrollsumma i varje steg
  båda gångerna), och lockstep-testerna med åtta frön i stället för två
  (39 av 39).

**CI bröts två gånger, av en orsak utanför ändringen**

Jobbet avbröts vid sin gräns på 30 minuter, också när det kördes om.
Steget som installerar webbläsarna hämtade omkring 190 systempaket från
Ubuntus paketspegel, som då lämnade några kilobyte i sekunden: steget
tog 24 respektive över 26 minuter mot ungefär en i vanliga fall. Lint,
enhetstesterna och bygget gick igenom båda gångerna. På användarens
besked kör jobbet nu i Playwrights egen avbild, där webbläsarna och
paketen redan finns, så att CI inte beror på spegeln. Avbildens version
står i `ci.yml` och måste ändras tillsammans med `@playwright/test`.

**Nya tester**

- `astar.test.ts` (3): nåbarheten är densamma som den gamla sökningen
  från varje ruta, öppen eller inte; regionerna räknas ut en gång; en
  ruta som inte är öppen.
- `visibility.test.ts` (2): sikten är densamma, ruta för ruta, som det
  gamla sättet genom tre matcher; en cirkel i öppen terräng.
- `combat.test.ts` (6): högst 40 sökningar per steg; färre än 40 söker
  alla i samma steg; med 500 har alla sökt i det trettonde steget och
  ingen väntar längre; vägen behålls mot ett stillastående mål; ny väg
  när målet flyttar sig; ny väg när något ställs i vägen.

**Äldre tester som ändrades, och varför**

- **Inget test ändrades för att gå igenom.** Balanstesterna,
  determinismtesterna och lockstep-testerna går igenom som de var.
- **`balance.test.ts`:** bara kommentaren. Den sa att alla tolv frön
  avgörs inom 25 minuter; nu är det tio inom 20, ett på 25 och ett på
  26. Testets frön och gränser är desamma.

**Beslut och lärdomar**

- **Profilera innan planen följs.** Planen räknade upp fyra åtgärder
  efter vad som såg dyrt ut i mätningen per system. Profileringen visade
  en femte, som gav mest och inte ändrar spelet, och att en av de fyra
  inte var värd att göra.
- **Ett test hittade en följd jag inte hade tänkt på.** När en soldat
  slutade söka om mot ett stillastående mål märkte den inte heller att
  målet hade murats in. Planen sa "och vägen fortfarande är fri"; jag
  hade hoppat över den delen.
- **Ett tak utan turordning svälter ut någon.** Med fler än 400 enheter
  och ett tak på 40 i listans ordning hade de sista aldrig fått söka.
  Därför går de som väntat längst först.

### Multiplayer, fas M2: kontrollsummor som upptäcker att spelen glider isär (2026-11-17)

Fas M1 (pull request 27) mergades först, efter grönt CI. Användaren
svarade "1 ja, 2 ja, 3 nej": merga pull request 27, gå vidare med M2,
och nej, `?stress=400` är inte mätt på telefon och Raspberry Pi än.

**Skärmdumpar:** inga. Fasen syns inte på skärmen förrän två spelare kan
mötas (M3).

**Avstämning mot planen**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Var 20:e steg skickar varje spelare kontrollsumman med turens meddelande | Klar | De tre senaste följer med varje meddelande |
| ... en kontrollsumma tar 0,4 ms med 400 enheter | Mätt under undersökningen | Inte mätt om |
| 2. Skiljer de sig stannar båda spelen och visar "Spelen har glidit isär" | Klar i logiken; texten inte prövad i webbläsaren | Det finns ännu ingen andra spelare att glida isär från |
| ... rummets värd skickar sitt spelläge, gästen laddar det, och spelet fortsätter | Klar | Värden är sida 0 tills M3 inför rum |
| ... 21 KB komprimerat med 400 enheter | Inte gjort | Spelläget skickas okomprimerat. Komprimeringen hör till förbindelsen, M3 |
| 3. I utvecklingsläge skrivs var lägena först skiljer sig | Delvis | Platsen räknas ut och sparas (`divergences[].where`) i testläge. Den skrivs inte ut någonstans än |
| Test: ett fel som läggs in hos den ena upptäcks inom en sekund | Klar | Vid nästa kontrollsumma: högst 20 steg efter felet |
| Test: efter omsynkningen är kontrollsummorna lika igen | Klar | Också över en förbindelse som tappar hälften |

**Vad som gjordes**

- **Kontrollsummor** (`check`, `compare` i `lockstep.ts`): efter vart
  20:e steg tar varje spelare en kontrollsumma av hela spelläget. Varje
  meddelande bär de tre senaste. Finns bådas för samma steg och de
  skiljer sig, stannar matchen (`session.stopped`).
- **Omsynkning:** värden skickar hela sitt spelläge (`StateMessage`) och
  väntar. Den andra gör sitt spel likt värdens (`adoptState`), bekräftar,
  och båda går vidare. Värden skickar om spelläget tills det är
  bekräftat.
- **Epoker:** varje omsynkning börjar en ny epok. Kontrollsummor från en
  äldre epok hör till ett spel som är utbytt och jämförs inte.
- **`adoptState`** byter spelläget på plats: den som håller i spelet,
  kartan eller kartans listor håller fortfarande i rätt sak. Det behövs
  för att bilden ska fortsätta rita rätt efter en omsynkning.
- **Spår i testläge:** med `trace` sparas en kopia av spelet vid de tre
  senaste kontrollsummorna. Värden skickar med sin kopia från steget där
  felet hittades, och den andra kan då säga var dess spel skilde sig,
  t.ex. `state.players.1.resources.wood: 4003 against 4000`.
- **Meddelandena** har fått `kind` (`orders` eller `state`), `epoch` och
  `checks`.
- **Spelet:** `GameScene.getAlert` visar "Spelen har glidit isär – synkar
  om" medan matchen står stilla av den orsaken.
- **Värden:** 20 steg mellan kontrollsummorna och 3 per meddelande, i
  `LOCKSTEP_CONFIG`.

**Mätt**

- Ett fel inlagt i steg 900 hittades i steg 919, vid kontrollsumman
  efter steg 920: inom en sekund. Omsynkningen kostade ett steg av
  1 800.
- Ett ordermeddelande är 219 byte i median och 356 som mest (två
  skriptade spelare som ger en order var i halvsekunden). Det skickas
  fem i sekunden per spelare.
- Spelläget som skickas vid en omsynkning var 86 KB med 133 enheter och
  byggnader, okomprimerat. Med 400 enheter är det 184 KB.
- **Fel över dåliga förbindelser:** åtta fel per match, omväxlande i
  värdens och den andras spel, på tolv frön och tre förbindelser (bra;
  en femtedel tappas; hälften tappas). Alla hittades och lagades, och
  spelen var lika i slutet. I CI körs två frön.

**Ett fel i min egen omsynkning, hittat av testet**

En spelare kan ligga upp till åtta steg före värden när värdens
spelläge kommer. Den backas då och spelar om de stegen. Min första
version hade redan glömt de order som hörde till dem, så omspelningen
gick utan dem, och spelen gled isär en gång till. Testet med en dålig
förbindelse räknade fyra isärglidningar där tre fel var inlagda. Nu
behålls en utförd tur fyra turer till.

**Saknas eller avviker**

- **Inget av det här går att se i spelet än.** Mot datorn tas inga
  kontrollsummor, och det finns ingen andra spelare.
- **Det är alltid värdens spel som behålls**, också när felet låg hos
  värden. Två spelare kan inte avgöra vem som har rätt; med en tredje
  hade majoriteten kunnat det.
- **Spelläget skickas okomprimerat**, upp till 184 KB, och i testläge
  dubbelt så mycket när spåret följer med. Supabases gräns på gratisnivån
  är 256 KB per meddelande. M3 måste komprimera eller dela upp.
- **Order som gavs men inte hunnit förseglas tappas** hos den som tar
  över värdens spel, och inga order tas emot medan matchen står stilla.
  Det rör som mest de senaste 200 ms.
- **En order kan visas som avvisad två gånger** för den som backas och
  spelar om några steg.
- **Platsen för felet skrivs inte ut.** Den finns i
  `session.divergences` i testläge. Var den ska visas bestäms när det
  finns något att visa den i.
- **Felet hittas, inte orsaken.** Kontrollsumman säger att spelen
  skiljer sig efter ett visst steg, och spåret säger i vilket tal. Vad
  som fick talet att skilja sig måste den som felsöker ta reda på.
- **Två fel inom samma sekund hittas som ett.**
- **En spelare som fuskar genom att ändra sitt spel** får det överskrivet
  om den inte är värd. Är den värd skrivs den andras över. Det här är
  inget skydd mot fusk.
- **Fler än två spelare är inte prövat.**
- **`adoptState` är inte prövad mot bilden.** Att kartan och figurerna
  ritas rätt efter en omsynkning är inte kontrollerat; det kan prövas
  först i M3.

**Inte kontrollerat**

- **Varningstexten i webbläsaren.** Det går inte att få två spel att
  glida isär där än.
- **En riktig förbindelse**, som i M1.
- **Hur ofta det händer på riktigt.** Efter M0 ska det inte hända alls
  mellan Chromium, Firefox och WebKit på x86. Riktig Safari och
  ARM-processorer är inte prövade, och det är just där den här fasen
  skulle visa sig behövas.

**Testresultat**

- Vitest: 979 av 979 (47 filer).
- Playwright: 190 av 190 i normal fart och 190 av 190 på en åtta gånger
  långsammare processor (`E2E_CPU_THROTTLE=8`).
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Nya tester** (`src/sim/lockstep.test.ts`, 14 nya, nu 39)

- En ensam spelare tar inga kontrollsummor.
- En kontrollsumma i sekunden, tre per meddelande, åtta sparade.
- Ett fel i ett enda tal hittas vid nästa kontrollsumma, var i sekunden
  det än kommer.
- Värden skickar sitt spel, den andra tar över det, och spelen är lika
  därefter; det är värdens spel som behålls också när felet var värdens.
- Inga order tas emot under omsynkningen, och de som var förseglade
  utförs i båda spelen i sina steg.
- Med spår kan den som fick sitt spel utbytt säga var det skilde sig.
- En gammal kontrollsumma som kommer sent ställer inte till något.
- Ett spelläge som inte kommer från värden avvisas, och samma spelläge
  tas bara emot en gång.
- Åtta fel per match över tre sorters förbindelse.
- `adoptState`: samma spel, samma objekt.

**Äldre tester som ändrades, och varför**

- **`lockstep.test.ts`:** meddelandena har fått `kind`, `epoch` och
  `checks`, och `receive` får spelet som tredje argument. Ett test
  väntade sig högst fyra sparade turer; nu sparas upp till åtta, se
  felet ovan.

**Beslut och lärdomar**

- **Testet med den dåliga förbindelsen betalade sig.** Felet i
  omsynkningen syntes inte med en perfekt förbindelse, där ingen spelare
  ligger före den andra.
- **Den som upptäcker felet måste säga det direkt.** Min första version
  lät den andra spelaren vänta med sin kontrollsumma till nästa tur, som
  aldrig kom, eftersom matchen stod stilla.

### Multiplayer, fas M1: orderkö och turer, utan nätverk (2026-11-17)

Fas M0 (pull request 26) mergades först, efter grönt CI. Användaren
svarade "Ja på alla" på tre frågor: att merga pull request 26, att
balanstestet får tillåta 10–25 minuter i stället för 10–20, och den
tredje, som var ett val ("Ska jag gå vidare med fas M1 nu, eller vänta
på din mätning med `?stress=400`?"). Min tolkning är att M1 skulle göras
nu; den beror inte på mätningen.

**Skärmdumpar:** inga. Fasen syns inte på skärmen: mot datorn beter sig
spelet som förut, och det finns ännu inget sätt att starta en match
mellan två spelare. Det som går att se är fördröjningen med
`?test=1&lockstep=2`, och den är en fördröjning, inte en bild.

**Avstämning mot planen**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. `src/sim/lockstep.ts`, ren logik: turer om 4 steg | Klar | |
| ... en order utförs i början av tur T + 2 | Klar, noggrannare än planen | Ordern får sitt steg, inte bara sin tur: alltid 8 steg efter att den gavs. Se avvikelserna |
| ... en tur körs först när båda spelarnas order har kommit | Klar | `isReady`; `step` svarar falskt och ändrar inget |
| ... fast ordning: sida 0 före sida 1, varje sidas i den ordning de gavs | Klar | |
| ... värdena i `src/data/` | Klar | `LOCKSTEP_CONFIG` |
| 2. All inmatning genom en enda `issue(order)` | Klar | Sex ställen i `GameScene` |
| ... spel mot datorn genom samma kö med fördröjningen 0 | Klar | |
| 3. Förhandskontroll direkt (`checkCommand`) | Klar | På en kopia av spelläget |
| ... det verkliga utfallet som en händelse när ordern utförs | Klar | `session.outcomes`; spelet visar de avvisade |
| 4. Spelarens sida är en inställning | Klar | `?side=1` i testläge |
| Test: två spel i samma process över en förbindelse som fördröjer, kastar om och tappar | Klar | Samma kontrollsumma efter varje steg, inte bara varje tur |
| Test: alla befintliga tester gröna utan ändring i spel mot datorn | Klar | Inget äldre test ändrades för spelets skull |
| Mätbart: en order syns hos båda 400 ms efter att den gavs, ±50 ms | Klar | 8 steg i logiken; 8–9 steg från knapptrycket i webbläsaren |

**Vad som gjordes**

- **`src/sim/lockstep.ts`:** `createSession`, `submit`, `step`,
  `isReady`, `receive`, `resend`, `takeOutbox`. Ren data och ren logik;
  att skicka meddelanden ligger utanför.
- **`src/data/lockstep.ts`:** 4 steg per tur, 2 turers fördröjning,
  högst 50 turer per meddelande.
- **`checkCommand`** i `commands.ts`.
- **`GameScene`:** `issue` för alla spelarens order; `runSteps` anropar
  `step`; avvisade order visas när de utförs; `this.local` och
  `this.opponent` i stället för konstanterna.
- **`main.ts`:** `?side=1` och `?lockstep=N`, bara i testläge.
- **Testgränssnittet:** `issue(command)`.
- **`src/sim/testOrders.ts`:** de skriptade spelarna, flyttade ur
  determinismtestet så att två tester kan använda dem.

**Hur meddelandena tål en dålig förbindelse**

Varje meddelande bär alla avsändarens turer som mottagaren inte har
bekräftat, och säger hur långt avsändaren har mottagarens. Ett tappat
meddelande lagas av nästa. Den som står stilla och väntar skickar sitt
meddelande igen.

**Mätt** (två skriptade spelare, 90 spelsekunder, två frön; varje sida
försöker köra ett steg per 50 ms)

| Förbindelse | Spelen lika efter varje steg | Hur långt matchen hann |
|---|---|---|
| Inget tappas, 50–100 ms på vägen | Ja | Full fart: minst 1 780 av 1 800 steg |
| Inget tappas, upp till 500 ms | Ja | Omkring 1 440 steg, 80 % av full fart; längsta väntan 0,5 s |
| En femtedel tappas, upp till 300 ms | Ja | Omkring 1 440 steg, 80 %; längsta väntan 1,25 s |
| Hälften tappas, upp till en sekund | Ja | 700–760 steg, 40 %; längsta väntan 3,2 s |

- **Fördröjningen måste vara längre än vägen.** Med upp till 500 ms på
  vägen och 400 ms fördröjning hinner ordern inte alltid fram i tid, och
  matchen går då i 80 % av full fart. Planens fas M3 mäter vägen och
  väljer fördröjningen efter den.
- En förbindelse som bryts helt stoppar båda spelen på samma steg, högst
  12 steg efter brottet, och de går vidare i takt när den är tillbaka.
- I webbläsaren med `?lockstep=2`: från knapptrycket på "Träna Samlare"
  tills arbetaren syns i kön går 9 eller 10 steg (åtta försök), också på
  en åtta gånger långsammare processor. Ordern utförs alltså 400–450 ms
  efter trycket.
- `checkCommand` tar 1,7 ms med 400 enheter och 0,5 ms i början av en
  match.

**Saknas eller avviker**

- **Det går inte att spela två ännu.** Ingen förbindelse, ingen lobby.
  Fasen är grunden; den syns först i M3.
- **En order får sitt steg, inte bara sin tur.** Planen sa att en order
  som ges under tur T utförs i början av tur T + 2. Då hade den utförts
  mellan 200 och 400 ms efter att den gavs. Nu är det alltid 8 steg.
- **En order som skulle avvisas nu skickas inte.** Planen sa inget om
  det. Spelaren får beskedet direkt, som mot datorn.
- **Två order kan båda se bra ut och den ena avvisas senare.** Den som
  trycker två gånger med mat till en får det andra beskedet 400 ms
  senare. Mot datorn märks det inte.
- **Förhandssvaret kopierar hela spelläget.** Det kostar 1,7 ms per
  order med 400 enheter. Det räcker gott för en spelare, men är inget
  att göra för varje bildruta.
- **Turerna är inte med i spelläget eller kontrollsumman**, och sparas
  inte med det. Återanslutning (M4) måste skicka dem för sig.
- **Datorspelarens order går inte genom kön.** Den ger dem inifrån
  steget, som förut. I en match mellan två spelare är den inte med.
- **Testgränssnittets `command` går förbi kön**, för vilken sida som
  helst. De flesta webbläsartester använder det. Spelarens egna order
  prövas genom kön av de tester som klickar, och av de nya.
- **Ingen som skickar om.** `resend` finns, men bara testerna anropar
  det. I spelet behövs det först när det finns en förbindelse.
- **Meddelandet har ingen version och ingen kontrollsumma.** Det är M2
  och M3.
- **Fler än två spelare är inte prövat**, fast logiken inte räknar med
  just två.
- **Den som spelar sida 1 har de röda figurerna.** Färgen följer sidan,
  inte vem som sitter vid skärmen.
- **`?side=1` och `?lockstep=N` finns bara i testläge.**
- **Stegtiden i räknaren** inkluderar nu att utföra de order som är
  dags, inte bara själva steget.
- **Inget ljud**, som i resten av spelet.

**Inte kontrollerat**

- **En riktig förbindelse.** Den dåliga förbindelsen i testerna är ett
  slumptal som bestämmer om och när ett meddelande kommer fram.
- **Två webbläsare mot varandra.** Båda spelen i testerna kör i samma
  process.
- **Hur 400 ms känns att spela med.** Jag kan mäta fördröjningen, inte
  uppleva den. `?test=1&lockstep=2` på den publicerade sidan visar den.
- **Firefox och WebKit** kör bara determinismmatcherna, inte de nya
  testerna.

**Testresultat**

- Vitest: 965 av 965 (47 filer).
- Playwright: 190 av 190 i normal fart och 190 av 190 på en åtta gånger
  långsammare processor (`E2E_CPU_THROTTLE=8`).
- CI på pull request 27: grön, med determinismmatcherna också i Firefox
  och WebKit.
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Nya tester**

- `src/sim/lockstep.test.ts` (25): förhandskontrollen; en spelare utan
  fördröjning, också mot en match med order utförda direkt; fördröjningen
  på exakt 8 steg var än i turen ordern ges; order som avvisas direkt
  och order som avvisas först när de utförs; två spelare i takt;
  ordningen mellan sidorna; väntan på den andras order; ett meddelande
  per tur; bekräftelser och glömska; meddelanden två gånger, sent och i
  fel ordning; åtta slag av meddelanden som avvisas; fyra dåliga
  förbindelser; och en som bryts.
- `tests/e2e/lockstep.spec.ts` (7).

**Äldre tester som ändrades, och varför**

- **`determinism.test.ts`:** hämtar de skriptade spelarna ur
  `src/sim/testOrders.ts`. Inget i vad testet prövar är ändrat.

**Beslut och lärdomar**

- **Fallet utan fördröjning är ett eget fall.** Min första version lät
  också den ensamma spelaren vänta på sin egen turs order, som då aldrig
  behövs. Testet för en ensam spelare fångade det direkt.
- **Jag skrev fel text i ett test och trodde först att spelet hade
  fel.** Meddelandet lyder "Ingen plats – bygg ett Ide", med litet b.
  Jag kontrollerade simuleringen innan jag ändrade något, och felet låg
  i testet.

### Multiplayer, fas M0: samma resultat i alla webbläsare (2026-11-17)

Användaren svarade "Ja på allt" på tre frågor efter undersökningen: att
bevaka och merga pull request 25, att planen är godkänd och att börja
med fas M0, och om förbindelsen. Den tredje frågan var ett val
("Supabase Realtime eller PeerJS, eller vill du pröva båda först som jag
föreslår?"); min tolkning är att båda prövas först, i fas M3.

Pull request 25 blev röd två gånger innan den mergades, se sist.

**Vad fasen skulle göra** (planen, M0) **och vad som gjordes**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Byt `Math.hypot` mot kvadratroten ur summan av kvadraterna | Klar | Sex ställen, genom `length` i `src/sim/math.ts` |
| 2. Byt `Math.sin` och `Math.cos` i `separateUnits`, och `atan2`, `sin`, `cos` i `towerSpot` | Klar, på annat sätt än planen sa | Planen sa en tabell med fasta riktningar. Jag skrev i stället egna `sin` och `cos` som räknar likadant överallt, så att kollisionen beter sig som förut. Se avvikelserna |
| 3. Lintregel som förbjuder dem i `src/sim/` | Klar | Den förbjuder också `**`, `Date` och `performance`, och hittade ett ställe jag hade missat |
| 4. Flytta kontrollsumman till `src/sim/checksum.ts` | Klar | |
| 5. Kör determinismtestet i Firefox och WebKit i CI och jämför med Chromium | Klar | `tests/e2e/determinism.spec.ts`. Varje motor jämförs med Node, inte med Chromium direkt; se avvikelserna |
| Test: determinismtestet grönt | Klar | |
| Test: samma kontrollsummor i tre motorer | Klar | I CI: Chromium, Firefox 155 och WebKit 26.6, alla lika med Node |
| Test: balanstesterna körs om | Klar | Ett av dem föll och är ändrat, se nedan |

**Vad som gjordes**

- **`src/sim/math.ts`:** `length(dx, dy)`, `sin` och `cos`. De använder
  bara de fyra räknesätten, `Math.sqrt` och rest, som språkets standard
  bestämmer exakt. Sinus och cosinus förs till inom ett kvarts varv och
  summeras ur sin potensserie, tolv led. De stämmer med de inbyggda
  till 13 decimaler inom tio varv, och till 10 decimaler för de stora
  vinklar kollisionen gör av enheternas id.
- **Bytta anrop:** `tileDistance`, `moveUnit`, `separateUnits` (två),
  `shootFromBuildings`, fiskeplatsernas avstånd i `gathering.ts`, och
  `towerSpot`, som inte längre tar någon vinkel av riktningen mot
  fienden utan vrider en normerad riktning.
- **`**` i `nearestReachable`** (kvadraten på ett avstånd i rutor) är
  bytt mot multiplikation. Lintregeln hittade det; jag hade missat det
  i genomläsningen under undersökningen. Det gällde heltal och gav
  troligen samma svar överallt redan.
- **Lintregeln** (`eslint.config.js`) gäller `src/sim/` utom testerna.
- **`src/sim/checksum.ts`:** `checksum` och `firstDifference`, flyttade
  ur determinismtestet.
- **`window.__TEST__.getChecksum()`:** webbläsaren räknar kontrollsumman
  själv.
- **`tests/e2e/determinism.spec.ts`:** webbläsaren spelar tre matcher
  bakom startskärmen och ger kontrollsumman varje spelsekund; testet
  spelar samma match i Node och jämför. Matcherna: fem minuter mot
  datorn (bygge, träning, torn, första anfallet), två arméer om 60 som
  möts på mitten, och två sidor om 50 Samlare.
- **Playwright och CI:** alla tester körs i Chromium; med
  `E2E_ALL_BROWSERS=1`, som CI sätter, körs determinismtestet också i
  Firefox och WebKit. CI installerar alla tre.

**Mätt**

- Determinismtestet: grönt med förvalda frön, och i en längre körning
  efter bytet (fyra frön, 25 minuter): åtta matcher, 219 874 steg och
  38 831 order utan skillnad.
- Varje webbläsare mot Node, de tre matcherna: 300, 75 och 60 jämförda
  spelsekunder, alla lika. Här i Chromium 153; i CI i Chromium, Firefox
  155 och WebKit 26.6 (189 webbläsartester, alla gröna).
- Matcher mellan två datorspelare på Medel, frö 1–12: 16,9, 13,7,
  20,2, 16,6, 18,6, 24,3, 16,2, 17,0, 20,4, 15,0, 21,3 och 15,9
  minuter. Åtta av tolv inom 10–20, alla inom 25. Före bytet var frö
  1–6: 16,9, 13,7, 18,6, 16,6, 15,4 och 24,3.
- Nivåerna mot varandra efter bytet: Medel vinner 8 av 8 mot Nybörjare
  och Proffs 7 av 8 mot Medel, som före bytet.

**Saknas eller avviker**

- **Matcherna går annorlunda än före fasen.** Reglerna är desamma, men
  avstånd skiljer sig i sista decimalen, och en match är känslig för
  det: frö 3 gick från 18,6 till 20,2 minuter och frö 5 från 15,4 till
  18,6.
- **Jag ändrade ett balanstest.** "En match mellan två datorspelare tar
  10–20 minuter" är nu 10–25 minuter. Målet 10–20 kommer från MVP:n;
  användaren har sagt att långa matcher är i sin ordning, men har inte
  godkänt just den här ändringen av testet.
- **Motorerna jämförs med Node, inte med varandra.** Planen sa "jämför
  med Chromiums". Varje webbläsare jämförs med samma match spelad i
  Node; är alla tre lika med Node är de lika med varandra.
- **Egna `sin` och `cos` i stället för en tabell.** Planen sa en tabell
  med fasta riktningar för två enheter på samma punkt. Med egna
  funktioner blir riktningen densamma som förut (till femton siffror),
  och samma funktioner går att använda på fler ställen senare.
- **`sin` av ett kvarts varv är 0,9999999999999999, inte 1.** Det
  påverkar inget i spelet, men funktionerna är inte exakta i sista
  siffran; de är lika överallt, vilket är det som räknas.
- **Kontrollsumman har ett litet minne utanför spelläget:** en tabell
  över summan av varje text den har sett (typnamn och fältnamn). Den
  påverkar inte resultatet.
- **Kontrollsumman antar att processorn lagrar tal med minsta byten
  först**, som alla datorer och telefoner spelet kan köras på gör.
- **Datorspelaren är inte med i en match mellan två spelare**, men
  dess tornplacering är ändå gjord motoroberoende, så att
  determinismtestet i tre motorer kan spela mot datorn.
- **Renderingen använder fortfarande `Math.hypot` med flera.** Det är
  avsiktligt: bilden påverkar inte spelläget.

**Inte kontrollerat**

- **Firefox och WebKit här.** Bara Chromium finns i den här miljön.
  Att de två andra motorerna ger samma kontrollsummor har bara CI
  visat; där gick det igenom.
- **Riktig Safari.** WebKit i CI är Linux-bygget, med samma
  JavaScript-motor som Safari men inte samma program som på en iPhone.
- **ARM-processorer.** Allt är kört på x86.
- **Resten av spelet i Firefox och WebKit.** De kör bara de tre
  determinismmatcherna. Att spelet startar där är därmed visat för
  första gången; att allt annat fungerar där är inte prövat.

**Testresultat**

- Vitest: 940 av 940 (46 filer).
- Playwright: 183 av 183 i normal fart. På en åtta gånger långsammare
  processor (`E2E_CPU_THROTTLE=8`) 182 av 183 i hela körningen; det som
  föll är rättat och går igenom, se nedan. Hela den strypta körningen
  är inte körd om efter rättningen.
- CI på pull request 26: 189 av 189 (183 i Chromium, tre i Firefox och
  tre i WebKit).
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Nya tester**

- `src/sim/math.test.ts` (5).
- `tests/e2e/determinism.spec.ts` (3 per webbläsare).

**Äldre tester som ändrades, och varför**

- **`balance.test.ts`:** övre gränsen för en match mellan två
  datorspelare är 25 minuter i stället för 20. Se avvikelserna.
- **`determinism.test.ts`:** hämtar kontrollsumman ur
  `src/sim/checksum.ts` i stället för att ha den själv.
- **`difficulty.spec.ts`, "?level= sätter nivån":** testet laddar
  spelet tre gånger och har fått den längre tidsgräns (`test.slow()`)
  som de andra testerna med tre laddningar har. I den strypta
  körningen tog det 36 sekunder mot gränsen 30. Det har legat nära
  gränsen sedan det skrevs; en laddning tar nu omkring tolv sekunder
  strypt.

**Pull request 25 var röd två gånger**

1. **Ett test gick över tidsgränsen.** Stridstestet i `stress.test.ts`
   spelade en och en halv minuts match med 126 enheter och tog över
   fem sekunder på CI:s maskin. Det tog tre här. Testet slutar nu när
   striden är igång, och filen har samma tidsgräns som de andra som
   spelar matcher.
2. **Hela jobbet avbröts efter 15 minuter**, mitt i webbläsartesterna.
   Inget hängde: enhetstesterna tar omkring fem minuter på CI sedan
   determinismtestet kom till, och webbläsartesterna sex till sju.
   Gränsen är nu 30 minuter.

**Beslut och lärdomar**

- **En regel hittar det som en genomläsning missar.** Jag läste igenom
  simuleringen efter funktioner som räknar olika och hittade fyra.
  Lintregeln hittade en femte samma minut som den slogs på.
- **Jag mätte tiden på fel maskin.** Båda felen i pull request 25 var
  tidsgränser som höll här och inte på CI. Ett nytt test som spelar en
  match ska ha samma tidsgräns som de andra från början, och jobbets
  gräns ska räknas om när testerna växer.

### Undersökning inför multiplayer via lockstep (2026-11-16)

Balansen och svårighetsgraderna (pull request 24) mergades först, efter
grönt CI, och användaren godkände nivåernas värden ("Ja på båda").

Användaren vill lägga till multiplayer för två spelare via lockstep, där
bara order skickas mellan spelarna, och bad om en undersökning innan
något byggs. Det enda som fick byggas var determinismtestet och
`?stress=400`. Planen står som egen del sist i `implementation-plan.md`
och **väntar på godkännande**.

**Skärmdumpar:** `docs/screenshots/stress-400-strid.png` (`?stress=400&stressmode=fight`:
två arméer som slåss på kartans mitt, räknaren visar "9 bilder/s · 352
enheter · steg 8,0 ms (längst 17,3)") och `stress-400-samlar.png`
(`?stress=400`: 406 enheter, 244 samlar). Bildfrekvensen i dem är
testmiljöns, som ritar utan grafikkort.

**1. Determinism: testet** (`src/sim/determinism.test.ts`)

- En match spelas in: varje order med sitt steg, som ren data. Sedan
  spelas ordern upp i två spel samtidigt, och en kontrollsumma av hela
  spelläget jämförs efter varje steg. Det ena spelet sparas och laddas
  som JSON var tionde sekund och får samma frågor som bilden ställer.
  Uppspelningen jämförs också steg för steg med den inspelade matchen.
- Order från två datorspelare (fångade på väg in i `applyCommand`), och
  från två skriptade spelare som ger alla tolv slag av order.
- **Lång körning** (åtta frön, upp till 40 minuter per match):
  - Datorspelare: åtta matcher, 270 017 steg, 53 333 order. Ingen
    skillnad. Fyra av matcherna var 40 minuter långa med Storiden som
    inte kan rivas, så att båda sidor växte till full storlek.
  - Skriptade spelare: åtta matcher, 366 940 steg, 58 914 order. Ingen
    skillnad. Alla tolv slag av order gavs och utfördes i varje match;
    ungefär hälften av ordern avvisades, vilket också ska gå likadant
    varje gång. Sju matcher var 40 minuter; en tog slut efter 26.
  - Sammanlagt 16 matcher, 636 957 steg och 112 247 order.
- **I webbläsaren:** samma inspelade order spelades i den byggda sidan i
  Chromium 153, med bilden igång, och gav samma spelläge som körningen i
  Node 22: 180 jämförelser per frö över 15 minuter, två frön, alla lika.
- Förvalt i CI är två frön och åtta minuter. Det tar omkring en minut.

**2. Källor till skillnader mellan enheter**

| Källa | Fynd |
|---|---|
| `Math.random` utanför den fröade slumpen | Finns inte i `src/sim/`. Slumpen används bara när kartan skapas; under en match dras inga slumptal |
| `Date`, klockor | Finns inte i `src/sim/`. Stegtiden mäts i `render` |
| Ordning i `Map`, `Set` och objekt | Används, men bara som tillfälliga tabeller inom ett steg, fyllda i en bestämd ordning. Språket garanterar insättningsordning. Inget sådant ligger i spelläget |
| Sortering | Sorteringen är stabil enligt standarden: lika element behåller sin ordning, och den ordningen är bestämd av spelläget |
| Flyttal | Positioner är flyttal. De fyra räknesätten och `Math.sqrt` är exakt bestämda och ger samma svar överallt |
| **`Math.hypot`** | **Risk.** Används i `tileDistance`, `moveUnit`, `separateUnits`, `shootFromBuildings` och `gathering.ts`. Sista decimalen är inte bestämd av standarden. I V8 skiljer den sig från `Math.sqrt(a*a + b*b)` för 38 % av två miljoner prövade par |
| **`Math.sin`, `Math.cos`** | **Risk.** I `separateUnits`, när två enheter står på exakt samma punkt |
| **`Math.atan2`, `sin`, `cos`** | **Risk**, men bara i datorspelarens tornplacering, som inte är med i en match mellan två spelare |
| Bildfrekvensberoende logik | Ingen i simuleringen. Se punkt 4 |
| Grafiken påverkar simuleringen | Nej. `render` skriver aldrig i spelläget utom i testgränssnittet; det spel som fick bildens frågor i testet höll takten med det som inte fick dem |
| Globalt tillstånd utanför spelläget | Inget i `src/sim/`. Ett sparat och laddat spel fortsätter likadant |
| Olika versioner av spelet | Inte hanterat i dag; planen låter spelarna jämföra version innan matchen |

De tre riskerna går inte att se i ett test som kör samma motor två
gånger. De är hittade genom läsning och måste rättas innan två olika
webbläsare spelar mot varandra (fas M0 i planen).

**3. Orderformatet**

- All spelarpåverkan under en match går genom `applyCommand(state,
  command)` med tolv slag av order. En order är ren data: tal, text och
  listor av id. Testet skickar varje order genom JSON innan den utförs.
- Datorspelaren går samma väg, från inuti steget.
- En order ger samma svar (utförd eller avvisad, och varför) varje gång
  den spelas upp.
- **Undantag**, alltså sådant som ändrar spelläget utan att vara en
  order:
  - `createGame` och dess val: frö, dimma, vilka sidor datorn spelar,
    svårighetsgrad och extra enheter (`?stress`).
  - `setDifficulty`, från startskärmen, före första steget.
  - Testgränssnittets `spawnUnit` och `setLife`, bara med `?test=1`.
- **Att ändra inför lockstep:**
  - Ordern utförs i dag i samma ögonblick som den ges, mellan två steg,
    från sex ställen i `render`. De måste gå genom en kö.
  - Gränssnittet använder svaret direkt, till exempel för att blinka
    rött vid "för lite mat".
  - Vilken sida spelaren har är en konstant (`LOCAL_PLAYER`, 39 ställen
    i `GameScene`).
  - En order säger själv vilken spelare den kommer från; mottagaren
    måste kontrollera det.

**4. Fasta steg**

- `consumeSteps` gör om tiden mellan två bildrutor till ett helt antal
  steg om 50 ms och sparar resten. Simuleringen ser aldrig tiden.
- Högst 5 steg körs per bildruta; tid därutöver kastas, så att en
  långsam enhet går långsammare i stället för att frysa. I lockstep
  måste i stället den snabbare spelaren vänta in den långsammare.
- Testgränssnittets `advance` kör steg utan bildrutor, och ger samma
  spel.

**5. Prestanda** (ett steg, utan ritning; Intel Xeon 2,3 GHz, en kärna;
budgeten är 50 ms)

| Läge | 100 enheter | 200 | 400 | Dyrast |
|---|---|---|---|---|
| Stillastående | 0,5 ms (1 %) | 0,9 ms (2 %) | 1,9 ms (4 %) | Sikten 83 % |
| Samlande | 0,8 ms (2 %) | 1,5 ms (3 %) | 2,6 ms (5 %) | Sikten 61 %, samlandet 22 % |
| Strid: arméerna möts på mitten | 1,6 ms (3 %), längst 4 | 2,2 ms (4 %), längst 9 | 4,1 ms (8 %), längst 19 | Striden 69 %, sikten 24 % |
| Strid: var enhet får sitt eget mål i samma steg | 3,9 ms (8 %), längst 42 | 8,4 ms (17 %), längst 88 | 17,4 ms (35 %), längst 163 | Striden 84 %: vägsökning |

- I samlarläget samlar 77, 133 och 206 av enheterna; resten får ingen
  plats vid en källa på sin kartsida och står stilla.
- Det sista läget är det värsta jag kunde ställa till med: alla enheter
  söker väg tvärs över kartan i samma steg, och sedan igen var tionde
  steg, eftersom alla fick sin order samtidigt. Med 400 enheter tar
  vart tionde steg 100–160 ms.
- Order kostar också: en förflyttningsorder för 200 enheter tvärs över
  kartan 16 ms, och hundra små samlarorder i samma steg 208 ms.
- En kontrollsumma av hela spelläget med 400 enheter tar 0,4 ms. Hela
  spelläget som JSON är 184 KB, komprimerat 21 KB.
- Mätt två gånger med samma resultat inom några procent. Den andra
  gången körde ett annat arbete på en annan kärna.

**6. `?stress=400`**

- `?stress=N` delar nu de extra enheterna på båda sidor, utan
  datorspelare: `?stress=400` ger 200 per sida (406 med Samlarna från
  början).
- `?stressmode=still`, `gather` (förval) eller `fight`.
- Räknaren visar tiden för ett simuleringssteg, skild från ritningen:
  medelvärdet sedan förra utskriften och det längsta steget under de
  senaste 10–20 sekunderna.
- Adresser att mäta med, på den publicerade sidan:
  - `?stress=400&stressmode=still`
  - `?stress=400`
  - `?stress=400&stressmode=fight`

**7. Åtgärder om det inte håller**, och **8. planen**: se
`implementation-plan.md`.

**Saknas eller avviker**

- **`?stress=N` betyder något annat än förut.** Förut fick spelaren alla
  N Samlare och datorspelaren spelade. Nu delas de på båda sidor och
  ingen datorspelare är med. `?stress=120` ger alltså 60 per sida. Det
  befintliga testet är ändrat efter det.
- **Jag byggde mer än en parameter:** tre lägen och en mätare för
  stegtiden. Utan dem går de tre lägena i punkt 5 inte att mäta på en
  telefon. Uppdraget sa "lägg till ?stress=400"; lägena och mätaren är
  min tolkning av vad som behövs för det.
- **Stresslägenas strid är inte det värsta fallet.** `fight` ger en
  förflyttningsorder per sida, och enheterna hittar själva sina mål när
  de möts. Det värsta fallet i punkt 5, där varje enhet får ett eget
  mål i samma steg, går inte att starta från adressraden: med
  krigsdimman på avvisas en attackorder mot något spelaren inte ser.
- **Samlarläget får inte alla i arbete**: omkring 240 av 406.
- **Striden tar slut.** När den ena armén har kapitulerat finns inget
  kvar att mäta; sidan får laddas om.
- **Testet ligger inte i `src/sim/checksum.ts`.** Kontrollsumman finns
  bara i testfilen, eftersom inget annat fick byggas. Planen flyttar
  den.
- **De långa körningarna ingår inte i CI.** Där körs två frön i åtta
  minuter.
- **Inget är rättat.** Riskerna i punkt 2 och prestandan i punkt 5 är
  rapporterade, inte åtgärdade.

**Inte kontrollerat**

- **Andra webbläsarmotorer.** Här finns bara Chromium. Att Safari och
  Firefox ger samma spel är inte prövat, och riskerna i punkt 2 gäller
  just dem.
- **Andra processorer.** Allt är kört på x86. ARM (telefoner, Raspberry
  Pi) ska ge samma svar för de räknesätt som används, men det är inte
  prövat.
- **Stegtiden på en telefon och på en Raspberry Pi.** Jag har inget
  mått på hur mycket långsammare de är än testmaskinen.
- **Bilden under uppspelningen i webbläsaren.** Bara ett fyrtiotal
  bildrutor ritades under de 18 000 stegen, eftersom stegen kördes
  utan att vänta på bilden.
- **Ritningens kostnad med 400 enheter** på en riktig enhet. Testmiljön
  ritar utan grafikkort och ger 8–15 bilder per sekund.
- **PeerJS och Supabase Realtime** är inte anropade härifrån.
  Uppgifterna är lästa i bibliotekens källkod och Supabases
  dokumentation. Vad som inte gick att bekräfta står i planen.
- **Order från en människa.** De inspelade ordern kommer från
  datorspelare och från skript.

**Testresultat**

- Vitest: 935 av 935 (45 filer).
- Playwright: 180 av 180 i normal fart och 180 av 180 på en åtta gånger
  långsammare processor (`E2E_CPU_THROTTLE=8`).
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.

**Nya tester**

- `src/sim/determinism.test.ts` (6 med förvalda frön).
- `src/sim/stress.test.ts` (10): fördelningen på två sidor, de tre
  lägena, och stegtidernas medel och längsta värde.
- `src/sim/game.test.ts`: flera uppsättningar extra enheter.
- `tests/e2e/loading-debug.spec.ts`: `?stress=400`, `?stressmode=`, och
  stegtiden i räknaren.

**Äldre tester som ändrades, och varför**

- **`loading-debug.spec.ts`:** räknarens text har fått stegtiden, och
  `?stress=120` ger 63 Samlare per sida i stället för 123 hos spelaren.

**Beslut och lärdomar**

- **Samma motor två gånger bevisar inte samma svar i två motorer.**
  Testet visar att simuleringen inte har någon dold slump eller dolt
  tillstånd. Skillnader mellan webbläsare måste hittas genom att läsa
  koden, eller genom att köra i flera webbläsare.
- **Prestandan avgörs av det värsta steget, inte av medelvärdet.** I
  lockstep väntar båda spelarna på det långsammaste steget hos den
  långsammaste enheten.
- **Behållaren startades om** under den långa körningen. Det som var
  klart låg i en loggfil; resten kördes om.

### Balansen mot datorspelaren och svårighetsgrader (2026-11-16)

Steg 5, palissad och port (pull request 23), mergades först, efter grönt
CI. Användaren svarade "Ja på alla." på tre frågor: att merga, att den
tredje fliken "Armé" är godkänd, och att gå vidare med balansen.

Jag mätte först och frågade sedan. Användarens svar (2026-11-16):

1. Ramkastarens nya värden: "ja".
2. Datorspelaren: "lagom i början, men klarar man det första så blir det
   bara lättare hela tiden och till slut anfaller inte datorn längre. Hade
   varit bra om man kunde välja nybörjare, medel och proffs. Nuvarande är
   medel."
3. Att korta matcher över 20 minuter: "Behövs inte, matcherna får gärna
   pågå länge".

**Skärmdumpar:** `docs/screenshots/svarighet-start.png` (startskärmen
med de tre nivåerna, Medel vald), `svarighet-proffs.png` (Proffs vald),
`svarighet-telefon.png` (390 px bred telefon),
`svarighet-telefon-liggande.png` (telefon i liggande läge: "Starta"
står till höger om nivåerna), och `svarighet-bas-easy.png`,
`svarighet-bas-medium.png` och `svarighet-bas-hard.png` (datorspelarens
bas 21 minuter in i en match på varje nivå, med krigsdimman av).

**Grundorsaken till att datorspelaren mattades av**

Mätt i 45 minuter långa matcher mot en sida som bara försvarar sig:
datorspelarens mat stod på 0–65 medan dess trä växte till 3 800, och
vågorna krympte till 4–8 soldater. Vågorna fortsatte gå varannan minut
(19 vågor på 45 minuter); att den slutar anfalla helt gick inte att
återskapa.

- När bären nära basen var slut hade den **högst fyra platser** för mat
  utan slut (en Fiskehytta med tre, och en Odling). Regeln var en Odling
  för varje 150 mat bären sjönk under 600, och det blir fyra. Två av
  dess sex mat-Samlare hamnade på trä.
- **Ingenting flyttade Samlare från trä till mat**, hur mycket trä den än
  hade.
- Den hade **10 Samlare hela matchen**, och en Krigshall, som tränar en
  soldat var 18:e sekund: aldrig fler än tio till en våg.
- Vågorna efter den tredje var alltid 10 som mest, och gick med dem som
  fanns.

**Vad som gjordes**

- **Ramkastaren:** 45 mat och 25 trä, 1,4 s mellan kasten
  (`UNIT_DEFS.ramkastare`). Kastarens atlas är byggd om; bara
  bildtakten i dess datafil ändrades, bilderna är oförändrade.
- **Matekonomin** (`placesWanted`): platser för så stor andel av
  mat-Samlarna som bären har sjunkit, alla när bären är slut.
- **Trä i överflöd** (`AI_CONFIG.surplus`, `woodWorkersWanted`,
  `AiState.woodSurplus`): vid 400 trä håller den 20 % av Samlarna på trä
  i stället för 40 % och bygger Odlingar åt de andra; vid 150 går den
  tillbaka.
- **Tillväxt** (`AI_CONFIG.growth`, `sizeWanted`): fler Samlare, fler
  soldater och fler Krigshallar efter bestämda tider.
- **Vågor som växer** (`AI_CONFIG.repeat.grow` och `maxSize`, `waveAt`).
- **Byggplats längre bort** (`buildSearchRadius` 22 i stället för 14):
  på flera kartor blev basen full och den tredje Krigshallen byggdes
  aldrig.
- **Svårighetsgrader:** `Difficulty`, `AI_LEVELS`, `AiState.level`,
  `createGame({ difficulty })`, `setDifficulty`. Hela `ai.ts` tar nivåns
  inställningar som argument i stället för att läsa `AI_CONFIG`.
- **Startskärmen:** tre knappar under rubriken "Svårighetsgrad"; valet
  minns så länge fliken är öppen (`session.ts`), också över "Spela
  igen". `?level=` i testläge.

**Värden** (förslag när detta skrevs; godkända av användaren
2026-11-16 med "Ja på båda"), alla i `src/data/ai.ts`

| | Nybörjare | Medel | Proffs |
|---|---|---|---|
| Samlare från början | 7 | 10 (som förut) | 14 |
| Soldater som mest | 10 | 20 (som förut) | 24 |
| Våg 1 | 3 vid 6–8 min | 4 vid 4–5,5 min (som förut) | 5 vid 3,5–5 min |
| Våg 2 | 4 vid 10–12 min | 6 vid 7–8,5 min (som förut) | 8 vid 6–7,5 min |
| Våg 3 | 5 vid 14–16 min | 8 vid 10–11,5 min (som förut) | 11 vid 8,5–10 min |
| Därefter | var 3:e min, 6 och +1 per våg, högst 12 | varannan min, 10 och +2, högst 30 | var 100:e s, 14 och +3, högst 45 |
| Växer | 15 min: 10 Samlare, 14 soldater | 10 min: 16 / 30 / 2 Krigshallar. 20 min: 22 / 40. 30 min: 28 / 50 / 3 | 7 min: 20 / 36 / 2. 14 min: 28 / 50 / 3. 25 min: 34 / 70 / 4 |
| Ramkastare | 1 på 3 | 1 på 2 (som förut) | 1 på 2 |
| Vakttorn | 1 | 1 (som förut) | 2 |

Gemensamt: trä i överflöd från 400, tillbaka vid 150, då 20 % på trä;
byggplats inom 22 rutor.

**Mätt** (matcher utan webbläsare)

- Medel mot en sida som bygger upp sig som Medel men aldrig anfaller:
  vågorna 4, 6, 8, 8, 7, 8, 11, 9, 16, 15, 18, 17, 14, 18, 20 på 36
  minuter (frö 1); på frö 2 vann Medel efter 20,3 minuter. Förut: 4–8
  från den fjärde vågen, och ingen vinst på 45 minuter.
- Nybörjare mot samma sida: 3, 4, 5, 6, 7, 8, 9, 10 på 30 minuter, ingen
  vinst (frö 1 och 2).
- Proffs mot samma sida: vinst efter 20,6 och 14,3 minuter.
- Medel mot Nybörjare: Medel vinner 8 av 8 (frö 1–4, båda sidor).
- Proffs mot Medel: Proffs vinner 7 av 8.
- Medel mot Medel, frö 1–6: 16,9, 13,7, 18,6, 16,6, 15,4 och 24,3
  minuter. Fem av sex inom 10–20.
- Ramkastaren, sten-sax-påse med nya värden: fyra river ett torn på
  21,8 s (27,8); en Ramkrigare vinner en mot en med 78 liv kvar (80),
  efter två spjut på vägen fram som förut.

**Avstämning mot beställningen**

| Punkt | Status | Kommentar |
|---|---|---|
| Ramkastaren 45 mat + 25 trä, 1,4 s | Klar | |
| Datorspelaren ska inte bli lättare och lättare | Klar | Vågorna växer; se mätningen |
| ... och inte sluta anfalla | Delvis | Ett fullständigt stopp gick inte att återskapa, så det är inte visat att det är borta. Se nedan |
| Välja Nybörjare, Medel och Proffs | Klar | På startskärmen; Medel förvalt |
| Nuvarande är Medel | Klar, med ändringar | De tre första vågorna, 10 Samlare och 20 soldater är som förut. Efter tio minuter växer den, vilket är rättningen. Se avvikelserna |
| Inte korta långa matcher | Klar | Inget är gjort för att korta dem |
| Alla värden i datafilerna | Klar | |

**Saknas eller avviker**

- **Nivåerna är bara prövade dator mot dator.** Ingen nivå är prövad mot
  en människa. (Värdena godkändes av användaren efter att detta
  skrevs.) Om Nybörjare är lagom för
  en nybörjare och Proffs svår nog för en van spelare vet jag inte.
- **Medel är inte exakt den gamla datorspelaren.** De tre första vågorna
  har samma tider och storlekar, men: Ramkastarna är billigare och
  kastar snabbare; Odlingarna kommer tidigare när bären sinar; och efter
  tio minuter växer den. Användaren kallade början "lagom"; jag har inte
  kunnat pröva att den fortfarande känns så.
- **"Slutar anfalla helt" är inte återskapat.** I mätningarna gick
  vågorna hela tiden, men små. Två sätt den fortfarande kan stanna på,
  som inte är ändrade: (1) förlorar den alla Samlare och har under 50
  mat kan den inte träna nya, som en spelare i samma läge; (2) är alla
  dess soldater ute i en våg som varken vinner eller kapitulerar, och
  armén är fulltalig, finns ingen hemma att skicka. Det senare såg jag
  bara när spelarens Storide gjordes oförstörbar för skärmdumparna.
- **En match mellan två Medel tog 24,3 minuter** på frö 6 (förut 13,1).
  Planens mål var 10–20 minuter; användaren har sagt att långa matcher
  är i sin ordning. Testet för målet prövar frö 1–3, som håller.
- **Nivån visas inte under matchen** eller på slutskärmen, och
  startskärmen förklarar inte vad nivåerna innebär: bara namnen.
- **Valet minns bara så länge fliken är öppen**, inte mellan besök.
- **Nivåerna väljs med mus eller finger**, inte med tangentbordet (som
  "Starta").
- **På en telefon i liggande läge** står "Starta" till höger om
  nivåerna, eftersom höjden inte räcker. Titeln ligger där över
  resursraden, som den gjorde förut.
- **`setDifficulty` anropas direkt av `GameScene`**, inte som ett
  kommando. Spelet skapas innan startskärmen visas, och funktionen
  vägrar efter första steget. Det är ett undantag från regeln att
  renderingen bara ändrar tillståndet genom kommandon, av samma slag som
  att den anropar `createGame`.
- **Datorspelaren bygger fortfarande bara en Kastbana och ett Visthus.**
  Med tre eller fyra Krigshallar hinner Kastbanan inte med sin andel, så
  Ramkastarna blir färre än en på två. Odlingar långt från basen får
  lång väg till närmaste avlämning.
- **Ett torn som faller ersätts inte**, som förut, på alla nivåer.
- **Mot en sida som aldrig anfaller växer datorspelarens lager igen** när
  armén är fulltalig (1 650 mat efter 21 minuter på Medel). Det används
  inte till något.
- **Inte kontrollerat:** vad som händer med lasten hos en Samlare som
  flyttas från trä till mat med trä i korgen.
- **Inte mätt:** bilder per sekund sent i en match på Proffs, med 34
  Samlare och upp till 70 soldater på datorspelarens sida. Stresstestet
  från MVP:n gäller 120 enheter.
- **Kastarens förhandsbilder är inte ombyggda.** En ombyggnad gav andra
  byte i tolv förhandsbilder fast inget i figuren är ändrat (atlasens
  bild blev identisk). Jag lät dem vara som de var och har inte utrett
  varför förhandsbilderna inte blir byte för byte lika.
- **Stöten på nära håll tar fortfarande 1,8 s**; bara kastet blev
  snabbare.
- **Inget ljud**, som i resten av spelet.
- **Fortfarande förslag sedan tidigare:** värdena i steg 3 (Smedjan),
  fem värden i steg 4 (stötens tid, spjutets fart, upptäcktsradien,
  kollisionsradien, Kastbanans synfält) och värdena i steg 5 (palissad
  och port).

**Testresultat**

- Vitest: 918 av 918 (43 filer). Första körningen föll ett äldre test,
  se nedan.
- Playwright: 178 av 178 i normal fart och 178 av 178 på en åtta gånger
  långsammare processor (`E2E_CPU_THROTTLE=8`).
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.

**Nya tester**

- `src/sim/ai/levels.test.ts` (21): nivåerna finns och Medel är
  förvald; ingen nivå får något gratis; varje nivå är hårdare än den
  förra på varje punkt; tillväxtens steg; vågorna växer upp till taket;
  första vågen på varje nivå går inom sitt fönster; Medel har tio
  Samlare och en Krigshall till tio minuter och fler därefter; trä i
  överflöd flyttar Samlare till mat och tillbaka; varje mat-Samlare får
  en plats när bären är slut.
- `src/sim/balance.test.ts`: en 24 minuter lång match mot en sida som
  håller ut, där ingen våg efter de tre första får vara mindre än 6, den
  största ska vara minst 16, och träet under 800. Den tar omkring en
  minut att köra.
- `tests/e2e/difficulty.spec.ts` (7): startskärmen visar tre nivåer med
  Medel vald; ett tryck väljer utan att starta; nivåerna spelar olika
  (7, 10 och 14 Samlare efter fem minuter); "Spela igen" och omladdning
  behåller nivån; `?level=`; telefon stående och liggande.
- `src/render/ui/layout.test.ts`: nivåknapparnas plats på fyra
  skärmstorlekar.

**Äldre tester som ändrades, och varför**

- **`throwing.test.ts`:** kastens steg (var 28:e i stället för var
  36:e), tiden för fyra kastare att riva ett torn (18–26 s i stället för
  25–35), och rubriken på testet tre mot tre, som inte längre är "för
  samma pris". Två nya tester låser priset och takten.
- **`thrower.spec.ts`:** priset i byggmenyn och det som dras.
- **`phase9-ai.spec.ts`:** datorspelarens minne har två nya fält
  (`level`, `woodSurplus`).
- **`ai.test.ts`, "bygger en Smedja":** testet väntade sig exakt en
  Krigshall när Smedjan stod klar. På frö 3 blir Smedjan klar efter tio
  minuter, då datorspelaren har börjat på sin andra. Det föll i den
  första hela körningen och kräver nu minst en färdig Krigshall.
- Inget test är avstängt, och ingen tidsgräns är höjd för ett befintligt
  test.

**Beslut och lärdomar**

- **Mät först, fråga sedan.** Utan mätningen hade jag justerat vågornas
  storlek. Felet låg i ekonomin: vågorna var små för att den inte hade
  mat, inte för att datafilen sa så.
- **En flaskhals i taget.** När maten kom fram visade det sig att en
  Krigshall inte hinner träna mer än tio soldater per våg; när fler
  Krigshallar skulle byggas visade det sig att basen var full.
- **`MODE` är upptaget.** Mätskriptet läste miljövariabeln `MODE`, som
  Vite sätter till `test`, och körde därför fel mätning första gången.

### Björnrasen komplett, steg 5: Palissad och port (2026-11-16)

Steg 4, Kastbana och Ramkastare (pull request 22), mergades först, efter
grönt CI. Användaren svarade "Ja på allt" på tre frågor: att merga, att
datorspelaren får ha 10 Samlare tills vidare, och att gå vidare med steg
5. De fem övriga värdena som tillkom i steg 4 (stötens tid, spjutets
fart, upptäcktsradien, kollisionsradien, Kastbanans synfält) nämndes
inte i frågan; min tolkning är att de fortfarande är förslag.

Det här är det sista av de fem stegen. Balansen mot datorspelaren, som
användaren sköt upp till efter steg 5, är inte gjord.

**Skärmdumpar:** `docs/screenshots/palissad-dras.png` (en palissad dras
ut med musen: åtta gröna rutor med delarna genomskinliga, texten "8
delar · 48 trä", och menyn med tre flikar), `palissad-bygge.png` (en
Samlare bygger delarna en i taget: tre står, resten är pålar),
`palissad-klar.png` (tre murar som möts i två hörn),
`port-placering.png` (porten på väg att sättas in i muren: grön ruta,
porten vänd som muren), `port-egna-fiender.png` (spelarens Ramkrigare går
genom porten; fiendens två har stannat utanför hörnet),
`palissad-anfall.png` (en fiende hugger på en del som brinner, med
livstapel), `palissad-telefon.png` (fliken Försvar på en 390 px bred
telefon: tre flikar på en rad och fyra knappar på två),
`palissad-pipeline.png` och `port-pipeline.png` (pipelinens bilder av
varje variant i tre stadier).

**Värden (förslag, väntar på godkännande)** i `BUILDING_DEFS.palissad`,
`BUILDING_DEFS.port` och `CONSTRUCTION_CONFIG`

| Värde | Förslag | Varför |
|---|---|---|
| Palissad, pris | 6 trä per del | En mur på 20 delar kostar 120 trä, som ett Vakttorn |
| Byggtid | 4 s per del | 20 delar tar en Samlare 80 s |
| Liv | 250 per del | Tre Ramkrigare som når samma del river den på 10 s |
| Synfält | 2 rutor | Muren ser bara det som står intill |
| Port, pris | 40 trä | Som sju delar |
| Byggtid / liv | 15 s / 400 | Starkare än en del, svagare än ett torn (500) |
| Synfält | 3 rutor | |
| Längsta linje | 30 delar | Så att ett felsläpp inte kostar hela lagret |
| Byggare går vidare inom | 30 rutor | Lika långt som längsta linjen |

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Dras ut i linje vid placering | Klar | Mus: tryck, dra, släpp. Pekskärm: tre tryck |
| Egna enheter går genom porten, fiender inte | Klar | Också medan porten byggs |
| Vägsökningen hanterar murar | Klar | Ett rutnät per sida, eftersom porten är öppen för den ena |
| ... när en mur byggs under pågående förflyttning | Klar | Enheten leds om runt muren, eller går så nära den kan |
| ... när en mur rivs under pågående förflyttning | Klar | Enheter på väg tar öppningen om den är kortare |
| Testa detta särskilt | Klar | Elva enhetstester om just det, och ett i webbläsaren; se nedan |
| Datorspelaren kan anfalla murar | Klar | |
| ... och ska inte fastna bakom dem | Klar | Den bryter igenom där muren står i vägen: mot en inmurad spelare vinner den 20 s senare än utan mur |
| Byggmenyn visar kostnad och beskrivning | Klar | "Bygg Palissad / 6 trä per del / Dras ut i en linje", "Bygg Port / 40 trä / Bara egna går igenom" |
| Alla värden i datafilerna | Klar | |
| Grafik via pipelinen enligt skalstandarden | Klar | Ny klass `wall`: minst 29 px; palissaden är 45 px, porten 48 |

**Testerna av vägsökningen** (`walls.test.ts`, "finding the way when
walls are built and torn down")

- En mur byggs tvärs över en gående enhets väg, öppen i båda ändar: den
  går runt, står aldrig på en murruta och kommer fram.
- En mur byggs från kant till kant: enheten går så nära målet den kan
  och stannar där.
- En mur reses på just den ruta enheten är på väg in på: den viker av.
- En del rivs medan en enhet går den långa vägen runt: den tar
  öppningen och är framme på under en tredjedel av tiden.
- En öppning som inte hjälper ändrar inte enhetens väg.
- En port sätts in i muren: den egna enheten tar porten, fiendens går
  fortfarande runt.
- En enhet skickas in i, och ut ur, en sluten ring: den går så nära det
  går och stannar utanför respektive innanför.
- Tjugo enheter korsar marken där en mur dras: alla kommer runt, ingen
  står någonsin på en murruta, och samma körning ger samma resultat.
- Samlare vars väg hem stängs av en mur fortsätter leverera genom sin
  egen port.
- En soldat vars mål stängs in ger upp, och når det när muren har fallit
  och den får en ny order.
- En ny enhet kommer ut på rätt sida om en mur intill byggnaden.

**Vad som gjordes**

- **Data:** `palissad` och `port` med `BuildingDef.wall` (`segment` eller
  `gate`) och `replaces`; fliken `army`; `CONSTRUCTION_CONFIG.maxLineLength`
  och `wallChainRadius`.
- **Vägsökning:** `buildPathGrid(state, owner)` och `PathGrids` (ett
  rutnät per sida), `pathTowards`, `pathCost`, och omledningen i
  `pathfinding/reroute.ts`.
- **Byggande:** `lineTiles`, `planLine`, `placeLine` (kommandot
  `buildLine`), porten som ersätter en del, och byggare som går vidare
  längs muren.
- **Datorspelaren:** `systems/breach.ts` (`canGetToAttack`,
  `wallInTheWay`), använt av vågornas soldater.
- **Grafik:** varianter i byggnadspipelinen; `buildings/bear/wall.toml`
  (tre varianter) och `gate.toml` (två), delen `gate_leaves`, och
  storleksklassen `wall`.
- **Spelet:** delarna ritas i den variant som passar grannarna;
  `PlacementController` och `PlacementView` drar ut och visar linjen.

**Saknas eller avviker**

- **Värdena är förslag.** Inget av dem är godkänt.
- **Byggmenyn har fått en tredje flik, "Armé".** Krigshall, Smedja och
  Kastbana ligger där nu; under Försvar ligger Vakttorn, Palissad och
  Port. Det stod inte i uppdraget. Frågan om en tredje flik eller mindre
  knappar stod öppen sedan steg 2, och det här är min rekommendation; den
  är inte godkänd. Med två flikar hade Försvar fått sju knappar.
- **En enhet som inte kan nå sitt mål går nu så nära den kan.** Förut
  stod den kvar där den var. Det gäller flyttorder till all avstängd
  mark, också bakom vatten och träd, inte bara bakom murar. Ett äldre
  test väntade sig det gamla och är ändrat.
- **En enhet som har stannat vid en mur går inte vidare när muren
  faller.** Den minns inte vart den skulle. Bara enheter som är på väg
  leds om.
- **En del kan inte placeras där en enhet står**, egen eller fiendens.
  Rutan blir röd och hoppas över, och muren får ett hål där. Också den
  Samlare som ska bygga kan stå i vägen.
- **Hela linjen eller ingenting.** Räcker träet inte till alla delar
  placeras ingen.
- **En sned linje blir en trappa** och kostar fler delar än en rak: 13
  delar för sju rutor snett.
- **Spelaren kan inte riva sina egna murar.** Det finns inget kommando
  för att riva något. Den som murar in sig får sätta in en port.
- **Porten ger inget tillbaka för delen den ersätter**, och delen tas
  bort genast, innan porten är färdig. Bygget stänger för fienden under
  tiden.
- **Porten ser alltid stängd ut.** Den öppnas inte när någon går
  igenom; enheten ritas halvgenomskinlig, som bakom andra byggnader.
- **Murar stoppar inte pilar och spjut.** Torn och Ramkastare skjuter
  och kastar över dem. Närstrid når inte över.
- **Spelarens enheter bryter inte igenom av sig själva.** En attackorder
  mot något bakom en mur ger upp, som förut när målet inte går att nå.
  Spelaren får peka ut muren.
- **Datorspelaren bygger inga murar**, och bara soldater i en anfallsvåg
  bryter igenom. Hemmavarande soldater som ska försvara basen, och
  Samlare som stängs ute från skog eller bär, gör det inte.
- **Varje soldat väljer sin egen del att bryta igenom**, den som står
  först i just dess väg. En våg kan alltså hugga på flera delar på en
  gång i stället för att samlas på en.
- **Varje del är en egen byggnad:** egen livstapel, egen rök, och ett
  klick markerar en del. "Laga" lagar en del i taget.
- **Hörn är fyrkanter.** En del med grannar åt två håll, eller ingen,
  ritas som en fyrkant av pålar; en sned mur blir en rad fyrkanter.
  Delar ritas inte ihop med träd, andra byggnader eller fiendens mur.
- **Pekflödet är bara prövat i emulering**, inte på en riktig telefon.
- **Inte mätt:** bilder per sekund med hundratals delar. Varje bildruta
  räknas linjen om medan den dras, och varje del väljer bild efter sina
  grannar.
- **Övriga byggnaders atlaser är inte byggda om** efter ändringen i
  `buildings.py`. `assets/previews/overview.png` är byggd om.
- **Inget ljud**, som i resten av spelet.

**Testresultat**

- Vitest: 888 av 888 tester gröna (42 filer). 58 är nya: 43 om murar,
  portar, vägsökning och genombrott (`walls.test.ts`), och resten om
  bildvalet och atlaserna
- Playwright: 171 av 171 gröna i normal fart (5,1 min) och 171 av 171
  med processorn strypt åtta gånger (16,7 min). 11 är nya
  (`walls.spec.ts`). I den första hela körningen föll två äldre tester,
  Fiskehyttans placeringstester: de jämförde förhandsbildens uppgifter
  exakt och kände inte till de två nya fälten. De är rättade
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.
- Matcher mellan två datorspelare, frö 1–6: 11,7, 18,6, 18,7, 16,5, 19,3
  och 13,1 minuter, samma som efter steg 4. Datorspelaren bygger inga
  murar, och omledningen ändrade inget utfall
- Mot en spelare som bara har en sluten ring av palissad runt Storidet:
  datorspelaren vinner efter 5,7, 5,5 och 5,6 minuter på frö 1–3, mot
  5,3, 5,2 och 5,3 utan mur. En del faller efter 4,7–4,9 minuter, och
  muren fördröjer den alltså med ungefär 20 sekunder

**Äldre tester som ändrades, och varför**

- **`commands.test.ts`:** "står kvar när målet inte går att nå" är nu
  "går så nära den kan". Det är den ändrade regeln ovan.
- **`population.test.ts`:** ett Ide är fortfarande billigast av husen,
  men palissaddelen, som köps i mängd, är undantagen.
- **Byggmenyns tester** (`commandPanel.test.ts`,
  `phase6-building.spec.ts`, `phase10-touch-start.spec.ts`,
  `forge.spec.ts`, `thrower.spec.ts`, `research.test.ts`,
  `throwing.test.ts`) väntar sig tre flikar, och Krigshall, Smedja och
  Kastbana under Armé.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Beslut och lärdomar**

- **Ett rutnät per sida.** Porten är det första i spelet som är hinder
  för den ena sidan och inte för den andra. Rutnätet tar därför en
  ägare, och allt som söker väg åt en enhet frågar efter dess sidas.
- **"Byggs" fanns till hälften, "rivs" inte alls.** Enheter leddes redan
  om när ett bygge ställdes i deras väg, men stannade tvärt om vägen
  stängdes helt, och ingenting hände när ett hinder försvann.
- **En byggare som bara ser fyra rutor lämnar halva muren.** Började den
  mitt på, vid porten, byggde den åt ena hållet och hade sedan för långt
  till resten. Den ser nu lika långt som en linje kan bli.
- **Jag skyllde ett fallande test på webbläsaren innan jag hade mätt.**
  Pektestet för muren föll, och jag antog att ett tryck också gav en
  musrörelse och ändrade spelets kod efter det. Loggning visade att
  testet saknade pekskärmsinställningen (`hasTouch`) som de andra
  pektesterna har. Ändringen i spelet togs tillbaka.

### Björnrasen komplett, steg 4: Kastbana och Ramkastare (2026-11-16)

Steg 3, Smedjan (pull request 21), mergades först, efter grönt CI.
Användaren godkände förslaget för steg 4 med "Ja": enheten heter
**Ramkastare** och kastar tallspjut, byggnaden heter **Kastbana** (inte
Skyttebana), kastaren slår svagt på nära håll, och värdena i tabellen
nedan gäller som förslag att justera efter att ha prövat.

**Skärmdumpar:** `docs/screenshots/kastbana-stadier.png` (Kastbanans tre
byggstadier i spelet), `kastbana-tranar.png` (Kastbanan markerad:
knappen "Träna Ramkastare / 50 mat, 40 trä / Kastar spjut på avstånd",
kö och stapel, och en färdig Ramkastare framför), `kastare-vald.png`
(markeringspanelen: "Kast 8 · Räckvidd 7 · Slag 3 · Rustning 0"),
`kastare-kastar.png` (fyra blå Ramkastare kastar på två röda Ramkrigare:
två spjut i luften, splitterstjärnor där de förra landade),
`kastare-mot-torn.png` (fyra röda Ramkastare river spelarens Vakttorn
utifrån; tornet är markerat, så dess räckviddsring syns, och kastarna
står precis utanför den), `kastare-narstrid.png` (Ramkrigarna har kommit
fram: kastarna stöter med spjuten), `kastbana-meny.png` och
`kastbana-telefon.png` (fliken Försvar med fem knappar, på 1280 px och
på en 390 px bred telefon), `kastare-pipeline.png` (figuren framifrån,
från sidan, bakifrån och i båda lagfärgerna) och `kastbana-pipeline.png`
(pipelinens bild av de tre stadierna).

**Värden** i `UNIT_DEFS.ramkastare`, `BUILDING_DEFS.kastbana`,
`AI_CONFIG.throwers` och `UI_CONFIG.projectile`

| Värde | Förslag | Godkänt i förslaget? |
|---|---|---|
| Ramkastare, pris | 50 mat, 40 trä | Ja |
| Träningstid | 20 s | Ja |
| Liv / rustning | 60 / 0 | Ja |
| Fart | 2,0 rutor/s | Ja |
| Kast | 8 i skada, ett var 1,8:e sekund, räckvidd 7 rutor | Ja |
| Slag på nära håll | 3 i skada | Ja |
| Synfält | 8 rutor | Ja |
| Kastbana | 130 trä, 30 s, 500 liv, 2×2 rutor, fliken Försvar | Ja |
| Vapen I/II | +2 per nivå på kastet | Ja |
| Tid mellan två slag på nära håll | 1,8 s | **Nej**, stod inte i förslaget |
| Spjutets fart | 10 rutor/s (pilen: 12) | **Nej** |
| Upptäcktsradie | 7 rutor, samma som räckvidden | **Nej** |
| Kollisionsradie | 0,40 rutor (Ramkrigare 0,45) | **Nej** |
| Kastbanans synfält | 5 rutor | **Nej** |
| Datorspelarens Samlare | 10, varav 4 på trä (förut 8, varav 3) | **Nej**, se avvikelserna |
| Datorspelarens andel kastare | 1 Ramkastare på 2 Ramkrigare | Ja |

**Sten, sax, påse, uppmätt i simuleringen** (`throwing.test.ts`)

| Möte | Resultat |
|---|---|
| 4 Ramkastare mot 1 Vakttorn | Tornet faller 27,8 s efter första kastet. Tornet skjuter inte en enda pil: kastarna står 7 rutor från dess kant, och det når 6 från sin mitt |
| 1 Ramkrigare mot 1 Ramkastare, från 7 rutors håll | Ramkrigaren vinner efter 8,6 s med 80 av 100 liv. Den tar 2 spjut på vägen fram (14 liv) och 3 stötar (6 liv) |
| 3 Ramkrigare mot 3 Ramkastare (180 mat + 75 trä mot 150 mat + 120 trä) | Alla tre Ramkastare kapitulerar; alla tre Ramkrigare står kvar med 80 liv var |
| 2 Ramkrigare mot 1 Vakttorn | Båda kapitulerar; tornet står kvar med 60 av 500 liv. Tre Ramkrigare river det |

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Ny byggnad som tränar en distansenhet | Klar | Kastbana tränar Ramkastare |
| Originellt namn och vapen som passar björnarna | Klar | Ramkastare med tallspjut; godkänt av användaren |
| Svag i närstrid, stark på avstånd | Klar | Kast 8 från 7 rutor; slag 3; 60 liv och ingen rustning |
| Ny figur i pipelinen med egna animationer | Klar | `bear_thrower`; `throw` och `jab` är nya i biblioteket |
| Tydlig sten-sax-påse mot Ramkrigaren och tornet | Klar | Se tabellen ovan; fyra tester håller den |
| Föreslå balansvärden | Klar | Godkända som förslag; sex värden tillkom, se tabellen |
| Byggmenyn visar kostnad och beskrivning | Klar | "Bygg Kastbana / 130 trä / Tränar Ramkastare" |
| Alla värden i datafilerna | Klar | |
| Grafik via pipelinen enligt skalstandarden | Klar | Figuren klass `warrior` (35,2 px, som Ramkrigaren); byggnaden klass `small` (krav 64 px, taket 73 px) |
| Datorspelaren bygger Kastbana och tränar kastare | Klar | Stod inte i uppdraget; ingick i det godkända förslaget |

**Vad som gjordes**

- **Data:** `UnitDef.ranged` (`RangedDef`), `UNIT_DEFS.ramkastare`,
  `BUILDING_DEFS.kastbana`, `ProjectileKind`, `AttackDef.projectile`,
  `AI_CONFIG.throwers`. Vapen och Rustning gäller Ramkastaren.
- **Simulering:** kast i `systems/combat.ts` (`attackMode`,
  `throwDistance`, `pursueOrThrow`, `throwingPath`, `provoke`),
  `systems/projectiles.ts` (`launchProjectile`), och `flyProjectiles`
  klarar byggnader som mål. `Projectile.kind`, `AttackTask.threw`.
- **Datorspelaren:** bygger en Kastbana, håller andelen kastare, och
  dess kastare tar torn utifrån.
- **Grafik:** `units/thrower.toml` med kastspjut, koger och lädermössa;
  animationerna `throw` och `jab`; `buildings/bear/range.toml` med
  delarna `shed_roof` och `target`; spjutet `javelin` i miljöns atlas.
- **Spelet:** figuren och byggnaden ritas från sina atlaser, spjutet
  flyger från kastarens hand, och markeringspanelen visar kast,
  räckvidd, slag och rustning.

**Saknas eller avviker**

- **Byggnaden heter Kastbana, inte Skyttebana.** Godkänt av användaren.
- **Sex värden stod inte i förslaget** och är alltså inte godkända: se
  tabellen.
- **Datorspelaren har 10 Samlare i stället för 8**, fyra på trä i
  stället för tre. Det stod inte i förslaget och är en balansändring.
  Grundorsak: en Ramkastare kostar 40 trä mot Ramkrigarens 25, och
  Kastbanan 130. Med 8 Samlare gick allt trä åt, och det som förut blev
  över till torn och Smedja fanns inte längre. Uppmätt på frö 1–6 med 8
  Samlare: på tre av sex kartor blev någon sida utan Smedja och utan
  torn, och på en utan Kastbana. Prövat: 4 av 8 på trä gav en
  match på 6,2 minuter; 4 av 9 gav en på 24,4 minuter och 400 trä över;
  4 av 10 gav alla byggnader på alla sex kartor och matcher på 11,7–19,3
  minuter. Datorspelaren samlar därmed en fjärdedel mer än förut, mot
  spelaren också.
- **En enhet som träffas av ett spjut svarar** (`provoke`). Det stod
  inte i förslaget. Utan det stod en sysslolös Ramkrigare kvar och tog
  emot spjut från 7 rutor, eftersom den själv upptäcker fiender på 6.
  Samlare svarar inte. En pil från ett torn väcker ingen: det är som
  förut.
- **Vapen gäller stöten också** (3 → 5 → 7), inte bara kastet.
  Förslaget sade "även på kastet"; uppgraderingen räknas per enhetstyp.
- **På byggnader kastar den alltid**, också när den står intill. Den
  slår bara fiendeenheter på en ruta intill dess egen.
- **Kastaren backar inte.** Kommer en fiende fram står den kvar och
  stöter. Den byter inte heller mål till den som slår på den.
- **Spjutet träffar alltid** om målet finns kvar, som tornets pil: det
  följer målet, flyger över träd och hus, och kan inte träffa någon
  annan.
- **Räckvidden mäts olika för kastare och torn:** kastarens till en
  byggnads närmaste kant, tornets från tornets mitt. Mot ett torn på en
  ruta skiljer det en halv ruta, till kastarens fördel.
- **Kastare i grupp står tätt.** De tar var sin ruta längs räckviddens
  rand, men rutorna ligger intill varandra (se `kastare-mot-torn.png`).
- **Spelarens Ramkastare kastar inte på byggnader av sig själva**, bara
  på enheter inom 7 rutor. Ett fientligt torn måste spelaren peka ut.
  Det gäller alla enheter sedan steg 2.
- **Datorspelarens Ramkrigare går fortfarande in i ett torns räckvidd**
  innan de vänder sig mot det. Bara dess kastare tar tornet utifrån.
- **Kogret visar alltid tre spjut**, hur många som än har kastats.
- **Det första kastet har ingen ansats.** Animationen börjar när spjutet
  lämnar handen, som krigarens hugg börjar när det träffar; ansatsen
  syns inför varje kast efter det första.
- **Stöten är långsam att se på:** åtta bildrutor på 1,8 sekunder.
- **Ett spjut mot en byggnad landar mitt på den**, halvvägs upp på
  väggen, inte på den vägg som vetter mot kastaren.
- **Köns ruta visar "R"** för både Ramkrigare och Ramkastare. De tränas
  i olika byggnader, så de står aldrig i samma kö.
- **Fliken Försvar har nu fyra byggnader och "Laga":** en rad på 1280
  px, tre rader på en telefon. Steg 5 lägger till två till.
- **Figurens atlas är 1024×818 px** (1,2 MB och 0,75 MB mask), lika stor
  som krigarens. Spelet laddar alltså två megabyte till.
- **Miljöns atlas är fortfarande 256×249 px** med spjutet i (38 bilder).
- **Tornet vinner knappt över två Ramkrigare:** det har 60 av 500 liv
  kvar. Tre river det.
- **Skärmdumpen mot tornet visar röda kastare mot spelarens torn.**
  Testgränssnittet kan inte ställa ut ett fientligt torn, så bilden är
  tagen åt andra hållet. Reglerna är desamma för båda sidor.
- **Övriga figurers och byggnaders atlaser är inte byggda om** efter
  tilläggen i de gemensamma `lib/armor.py`, `lib/weapons.py` och
  `lib/structures.py`. Tilläggen är nya delar som bara kastaren och
  Kastbanan använder. `assets/previews/overview.png` är byggd om.
- **Balansen mot en mänsklig spelare är inte prövad.** Den tas efter
  steg 5, som användaren har bestämt.
- **Inte mätt:** bilder per sekund med många spjut i luften.
  **Inte prövat:** en riktig telefon.
- **Inget ljud**, som i resten av spelet.

**Testresultat**

- Vitest: 830 av 830 tester gröna (41 filer). 62 är nya: 35 om kast och
  sten-sax-påse (`throwing.test.ts`), 5 om datorspelaren, och resten om
  figurens atlas, byggnadens atlas, animationsvalet, spjutets bild och
  markeringspanelen
- Playwright: 160 av 160 gröna i normal fart (4,5 min) och 160 av 160
  med processorn strypt åtta gånger (14,3 min). 8 är nya
  (`thrower.spec.ts`)
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.
- Matcher mellan två datorspelare, frö 1–6: 11,7, 18,6, 18,7, 16,5, 19,3
  och 13,1 minuter. Kastbanan står klar efter 3,3–5,5 minuter, tornet
  efter 4,8–12,7 och Smedjan efter 6,3–12,8. På frö 5 bygger den ena
  sidan ingen Smedja.

**Äldre tester som ändrades, och varför**

- **Byggmenyns tester** (`commandPanel.test.ts`,
  `phase6-building.spec.ts`) väntar sig "Bygg Kastbana" under Försvar.
- **Texten på knappen Vapen** är "+2 skada, soldater" i stället för
  "+2 skada, krigare" (`commandPanel.test.ts`, `forge.spec.ts`),
  eftersom den gäller två slags soldater.
- **`buildingAtlas.test.ts`** prövar nu också Smedjans och Kastbanans
  atlaser; Smedjan saknades i listan sedan steg 3.
- Inget test är avstängt, och ingen tidsgräns är höjd. Datorspelarens
  tester för torn och Smedja föll med 8 Samlare och går igenom oändrade
  med 10.

**Beslut och lärdomar**

- **Spjutet är samma sak som pilen.** Projektilerna låg redan i
  speltillståndet; de fick ett slag (`kind`), en avsändare som kan vara
  en enhet och ett mål som kan vara en byggnad. Tornets kod blev kortare.
- **"Stanna så fort den når" räcker inte för en grupp.** Det första
  försöket på papper lät kastare som hamnade på en upptagen ruta gå
  vidare mot målet: den tredje och fjärde i en kolonn hade då hamnat
  inom tornets räckvidd. Nu väljs en egen ruta inom räckvidd i förväg,
  den närmaste, och det blir en ruta på randen.
- **En ny enhet ändrar ekonomin för den som spelar utan marginal.**
  Datorspelaren gjorde av med allt den samlade. När soldaterna började
  kosta mer trä försvann det som blev över, och med det torn och Smedja,
  utan att någon regel om dem hade ändrats.
- **Ett test som ställer ut byggnader på måfå prövar kartan, inte
  spelet.** En Kastbana som testet lade i en ficka mellan träd kunde
  inte släppa ut sin andra kastare. Testet låter nu datorspelaren
  placera sina byggnader själv.

### Björnrasen komplett, steg 3: Smedja (2026-11-15)

Flikarna i byggmenyn (pull request 20) mergades först, efter grönt CI.

**Skärmdumpar:** `docs/screenshots/smedja-stadier.png` (Smedjans tre
byggstadier i spelet), `smedja-forskar.png` (tre uppgraderingar i kö:
knapparna nedtonade med "Pågår", kön "Va, Ru, Ve" med stapel, och stapeln
över byggnaden), `smedja-forlopp-narbild.png` (närbild av stapeln över
Smedjan med två prickar för dem som väntar), `smedja-krigare.png` (en
Ramkrigare efter två nivåer Vapen och en nivå Rustning: "Skada 14 (+4) ·
Rustning 2 (+1)"), `smedja-paneler.png` (Smedjans panel med "Vapen II"
som "Fullt utvecklad", och raderna för en Ramkrigare och en Samlare) och
`smedja-pipeline.png` (pipelinens bild av de tre stadierna).

**Värden (förslag, väntar på godkännande)** i `src/data/upgrades.ts`,
`BUILDING_DEFS.smedja` och `AI_CONFIG.research`

| Värde | Förslag |
|---|---|
| Smedja | 150 trä, 35 s, 600 liv, 2×2 rutor, synfält 5, fliken Försvar |
| Vapen I / II | +2 skada var för Ramkrigare (10 → 12 → 14). 100 mat, 50 trä, 40 s / 175 mat, 100 trä, 60 s |
| Rustning I / II | +1 rustning var för alla enheter. 75 mat, 75 trä, 40 s / 150 mat, 150 trä, 60 s |
| Verktyg I / II | +20 % fart var i allt samlande, för Samlare. 100 mat, 50 trä, 40 s / 175 mat, 100 trä, 60 s |
| Datorspelaren | Smedja vid 200 trä i lager; ordning Vapen, Rustning, Verktyg; sparar till nästa uppgradering när den har 6 Ramkrigare eller fler |

Vad de betyder i spelet:

- **Vapen II:** en Ramkrigare fäller en annan Ramkrigare, som inte har
  uppgraderad rustning, på 8 slag i stället för 12 (13 mot 9 per slag).
- **Rustning II:** ett torns pil tar 6 i stället för 8 av en Ramkrigare,
  som då tål 17 pilar i stället för 13.
- **Verktyg II:** en Samlare tar ett bär eller ett vedträ på 14 steg i
  stället för 20, alltså 43 % fortare; en Odling ger en mat på 36 steg i
  stället för 50.
- Allt, båda nivåerna av alla tre: 775 mat och 525 trä, och 5 minuter
  i en Smedja.

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Uppgraderingar som köps en gång och gäller alla enheter | Klar | De hör till sidan: gäller även enheter som tränas senare |
| Bättre vapen, bättre rustning, snabbare samlande | Klar | Vapen, Rustning, Verktyg |
| Två nivåer av vardera | Klar | |
| Kö och förlopp syns på byggnaden | Klar | Stapel över Smedjan med prickar för kön; kö och stapel i panelen |
| Uppgraderade värden syns på enheten | Avviker | I markeringspanelen, inte på enhetens bild; se nedan |
| Datorspelaren forskar när den har råd | Klar | Och sparar för det; se nedan |
| Byggmenyn visar kostnad och beskrivning | Klar | "Bygg Smedja / 150 trä / Uppgraderar enheter" |
| Grafik via pipelinen enligt skalstandarden | Klar | Klass `small`: krav 64 px, Smedjan är 74 px |

**Vad som gjordes**

- **Data:** `src/data/upgrades.ts` (`UPGRADE_DEFS`), `BuildingDef.researches`.
- **Simulering:** `PlayerState.upgrades`, `src/sim/upgrades.ts`
  (`unitDamage`, `unitArmor`, `gatherSpeed`), forskningskön i
  `systems/research.ts`, kommandona `research` och `cancelResearch`,
  händelsen `upgradeDone`.
- **Datorspelaren:** bygger en Smedja och forskar.
- **Grafik:** `tools/blender/buildings/bear/forge.toml` med två nya delar
  i `lib/structures.py` (städ och härd).
- **Spelet:** Smedjans panel, stapel över byggnaden, tredje rad i
  markeringspanelen, meddelande när en uppgradering är klar.

**Saknas eller avviker**

- **Värdena är förslag.** Inget av dem är godkänt.
- **"Syns på enheten" betyder här markeringspanelen.** En egen enhet
  visar sina värden med tillägget inom parentes. Enhetens bild ändras
  inte: en Ramkrigare med Vapen II ser ut som en utan.
- **Fiendens uppgraderingar syns inte alls.** Raden visas bara för egna
  enheter, och fiendens Smedja visar ingen stapel.
- **Vapen gäller bara Ramkrigare.** Samlarens 3 i skada och Vakttornets
  pilar påverkas inte. Rustning gäller alla enheter men inga byggnader.
- **En nivå av en uppgradering åt gången.** Båda nivåerna av Vapen går
  inte att ställa i kö samtidigt; knappen är nedtonad tills den första
  är klar. Då är det alltid entydigt vilken nivå som ligger i kön och
  vad den kostade.
- **Stapeln över byggnaden finns bara för forskning.** Storidet och
  Krigshallen visar ingen stapel när de tränar enheter.
- **Markeringspanelen är 20 px högre** (84 i stället för 64), för alla
  markeringar, också när tredje raden är tom.
- **Köns rutor har två bokstäver** ("Va", "Ru", "Ve"), eftersom Vapen
  och Verktyg börjar på samma.
- **"Snabbare samlande" heter Verktyg** och gäller också Odling och
  Fiskehytta, inte bara bär och trä.
- **Datorspelaren sparar till uppgraderingar.** Utan det forskade den
  aldrig: soldatträningen tog maten först varje gång (uppmätt: Smedjan
  byggdes efter 7–12 minuter och stod sedan oanvänd). Nu tränar den inga
  nya Ramkrigare medan den har 6 eller fler och väntar på att ha råd.
- **Matcher mellan två datorspelare:** 18,6, 18,6, 17,2, 16,0, 13,0 och
  13,6 minuter på frö 1–6, alla under 20. Första uppgraderingen blir
  klar efter 8–13 minuter. Balansen i övrigt tas efter steg 5, som
  användaren har bestämt.
- **Fliken Försvar har nu tre byggnader och "Laga".**
- **Övriga byggnaders atlaser är inte byggda om** efter tilläggen i den
  gemensamma `lib/structures.py`. De två nya delarna används bara av
  Smedjan.
- **Inte mätt:** bilder per sekund. **Inte prövat:** en riktig telefon.
- **Inget ljud**, som i resten av spelet.

**Testresultat**

- Vitest: 768 av 768 (38 nya: uppgraderingarnas verkan, forskningskön,
  datorspelarens Smedja, Smedjans panel och enhetens värden)
- Playwright: 152 av 152 i normal fart (6 nya i `forge.spec.ts`) på det
  slutliga bygget, och 152 av 152 med webbläsaren nedbromsad 8 gånger.
  Den första normalkörningen gav 151 av 152: ett torntest från steg 2
  föll (se nedan). Efter rättningen är den nedbromsade körningen inte
  gjord om i sin helhet; det rättade testet går igenom nedbromsat tre
  gånger av tre
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.

**Äldre tester som ändrades, och varför**

- **`combat.test.ts` och `shooting.test.ts`:** `strikeDamage` och
  `shotDamage` tar nu speltillståndet, eftersom skada och rustning beror
  på sidans uppgraderingar.
- **`commandPanel.test.ts`:** en plats i kön har inte längre fältet
  `unit`, och panelen säger vad kön håller (`queueOf`).
- **Byggmenyns tester** (`commandPanel.test.ts`,
  `phase6-building.spec.ts`) väntar sig "Bygg Smedja" under Försvar.
- **`tower.spec.ts`, "skjuter en pil":** testet jämförde den första och
  den sista bilden av "pilen" under 14 steg. Spelet går vidare i realtid
  mellan stegen, så på en snabb maskin hann tornet skjuta en andra pil,
  och den sista bilden var då en annan pil nära tornet. Testet föll en
  gång av två i normal fart, aldrig nedbromsat. Det följer nu en pil
  (samma id) och håller sidans klocka stilla, med en bildruta per steg,
  så att antalet bilder inte beror på maskinens fart. Felet låg i
  testet, inte i tornet.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Beslut och lärdomar**

- **Uppgraderingarna hör till sidan, och verkan räknas ut vid
  användningen.** Inget skrivs in i enheterna. Därför gäller en
  uppgradering genast för alla, också dem som tränas senare, och det
  finns inget att hålla i synk.
- **"När den har råd" kräver att något annat väntar.** En datorspelare
  som alltid tränar soldater först har aldrig råd med något dyrare än
  en soldat.

### Byggmenyn får flikar (2026-11-15)

Efter steg 2 hade byggmenyn sju knappar: två rader på en vanlig skärm och
fyra på en telefon, där den skymde den markerade Samlaren. Förslaget att
dela den i två flikar före steg 3 godkändes av användaren ("Ja på allt.
Kör efter din rekommendation").

**Användarens beslut samma dag**

- Pull request 19 (Vakttornet) mergas när CI är grönt. Gjort.
- Byggmenyn delas i flikar som en egen liten ändring före steg 3. Den här.
- Balansen mot datorspelaren (matchlängden efter tornen) tas samlat efter
  steg 5, inte nu.
- Min tolkning: "Ja på allt" godkände också de föreslagna värdena för
  lagningen (steg 1) och Vakttornet (steg 2), som stod under rubriken
  "Värden att godkänna" i samma meddelande. Användaren sa det inte
  uttryckligen om värdena.

**Skärmdumpar:** `docs/screenshots/meny-flikar.png` (båda flikarna på en
1280 px bred skärm) och `meny-flikar-telefon.png` (båda på en 390 px bred
skärm).

**Vad som gjordes**

- `BuildingDef.menu` och `BUILD_MENUS` i `src/data/buildings.ts`:
  Ekonomi (Visthus, Ide, Odling, Fiskehytta) och Försvar (Krigshall,
  Vakttorn). Flikarnas namn står i `STRINGS.menus`.
- `describeCommandPanel` tar fliken som argument och ger `tabs`;
  `commandPanelLayout` och `commandPanelHit` har fått flikraden.
- `UiScene` ritar flikarna (den aktiva blå) och `GameScene` håller reda
  på vald flik.

**Saknas eller avviker**

- **På telefon är Ekonomi fortfarande tre rader plus flikraden** (270 px
  mot 296 förut) och skymmer fortfarande Samlaren delvis. Vinsten är att
  menyn inte växer mer där: nya byggnader hamnar under Försvar.
- **Försvar växer.** Efter steg 3–5 (Smedja, Skyttebana, Palissad, Port)
  har den sex byggnader och "Laga": två rader på en vanlig skärm och fyra
  på en telefon. Då behövs en tredje flik, eller mindre knappar. Inte
  beslutat.
- **Panelen byter höjd mellan flikarna**, eftersom de har olika många
  knappar.
- **Ingen tangent byter flik.** Bara klick och tryck.
- **Vald flik minns bara tills sidan laddas om.**

**Testresultat**

- Vitest: 730 av 730 (6 nya, för flikarna)
- Playwright: 146 av 146 i normal fart (1 nytt) och 146 av 146 med
  webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Äldre tester som ändrades, och varför**

- **Byggmenyns tester** (`commandPanel.test.ts`, `phase6-building.spec.ts`)
  väntar sig nu Ekonomi-flikens knappar och de två flikarna.
- **`phase6-building.spec.ts`** och **`tower.spec.ts`** byter till fliken
  Försvar innan de trycker på "Bygg Krigshall" och "Bygg Vakttorn".
- **`phase10-touch-start.spec.ts`** räknar Ekonomi-flikens knappar och
  prövar att flikarna ryms och går att trycka på.
- **Två kartester gör mindre dubbelarbete.** `mapgen.test.ts` ("vatten
  vid varje startplats") räknade upp hyttplatserna två gånger per
  startplats för 40 frön, och `fairStart.test.ts` gjorde om samma 40
  kartor i vart och ett av sina tre tester. De tog 3,3 respektive 2–3 s
  mot gränsen 5 s och föll när enhetstesterna kördes samtidigt som en
  nedbromsad webbläsarkörning. Kartorna och hyttplatserna räknas nu en
  gång och delas; det som kontrolleras är detsamma.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Lärdom**

- **Mät inte två saker på samma maskin samtidigt.** Enhetstester som
  körs under en nedbromsad webbläsarkörning faller på tid utan att något
  är fel: till slut föll även balanstestet, som har två minuter på sig.
  Sviterna körs nu efter varandra.

### Björnrasen komplett, steg 2: Vakttorn (2026-11-15)

Användaren godkände att gå vidare efter steg 1 ("Ja"). Steg 1 är pull
request 18, mergad 2026-11-15 efter grönt CI.

**Skärmdumpar:** `docs/screenshots/vakttorn-stadier.png` (tornets tre
byggstadier i spelet; det färdiga är markerat och visar sin
räckviddsring), `vakttorn-skjuter.png` (två torn skjuter på samma
Ramkrigare; pilarna har fjädrar i lagfärg), `vakttorn-traff.png` (en
träffad Ramkrigare blinkar vitt med splitterstjärnan på sig, och nästa
pil är på väg), `vakttorn-placering.png` (tornet placeras: bild, grönt
fotavtryck och räckviddsring; menyn med sju knappar),
`vakttorn-markerat.png` (markeringspanelen: "Skada 9 · Räckvidd 6"),
`vakttorn-telefon.png` (menyn på en 390 px bred skärm) och
`vakttorn-pipeline.png` (pipelinens bild av de tre stadierna).

**Värden (förslag, väntar på godkännande)** i `BUILDING_DEFS.vakttorn`,
`AI_CONFIG.towers` och `UI_CONFIG`

| Värde | Förslag | Varför |
|---|---|---|
| Kostnad | 120 trä | Mellan Fiskehytta (100) och Krigshall (150) |
| Byggtid | 30 s | Längre än ett Visthus, kortare än en Krigshall |
| Liv | 500 | Fyra Ramkrigare river det på 15 s |
| Storlek | 1×1 ruta | Ett torn, inte ett hus |
| Synfält | 8 rutor | Mer än räckvidden, näst mest efter Storidet (9) |
| Räckvidd | 6 rutor | Samma som en Ramkrigares upptäcktsradie |
| Skada | 9 per skott | 8 mot en Ramkrigare (rustning 1), 9 mot en Samlare |
| Tid mellan skott | 1,5 s | 5–6 liv per sekund; en Ramkrigare gör 8,3 |
| Pilens fart | 12 rutor/s | Framme på en halv sekund vid full räckvidd |
| Datorspelaren | 1 torn, vid 150 trä i lager, 6 rutor från Storidet mot fienden | Se avvikelserna |

Ett torn fäller en Ramkrigare (100 liv) på 13 skott, cirka 19 sekunder,
och en Samlare på 5 skott.

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Skjuter automatiskt på närmaste fiende inom räckvidd | Klar | Enheter, inte byggnader |
| Ger sikt i dimman | Klar | 8 rutor |
| Projektil som syns | Klar | En pil i lagfärg som flyger i en båge från plattformen |
| Träffeffekt | Klar | Vit blink på målet och en splitterstjärna i 220 ms |
| Kan lagas | Klar | Som övriga byggnader; ryker och brinner när det är skadat |
| Datorspelaren bygger torn vid sin bas | Avviker | Ett torn, inte flera; se nedan |
| Byggmenyn visar kostnad och beskrivning | Klar | "Bygg Vakttorn / 120 trä / Skjuter på fiender" |
| Grafik via pipelinen enligt skalstandarden | Klar | Ny klass `tower`: minst 96 px, tornet är 120 px |

**Vad som gjordes**

- **Simulering:** `BuildingDef.attack`, `Building.attackCooldown`,
  `state.projectiles` och systemet `systems/shooting.ts`
  (`shootFromBuildings`, `flyProjectiles`), med händelserna `shot` och
  `projectileHit`.
- **Datorspelaren:** bygger ett torn, och dess anfallare river ett torn
  som når dem innan de går vidare.
- **Grafik:** `tools/blender/buildings/bear/tower.toml` (tre stadier,
  inga nya delar), och i miljöns atlas pilen (`arrow`) och
  splitterstjärnan (`hit`).
- **Spelet:** `ProjectileView`, räckviddsring vid markering och
  placering, "Skada 9 · Räckvidd 6" i markeringspanelen.

**Saknas eller avviker**

- **Värdena är förslag.** Inget av dem är godkänt. Det gäller fortfarande
  även värdena för lagningen i steg 1.
- **Datorspelaren bygger bara ett torn, och ersätter det inte.** Med två
  torn var, eller med torn som byggs upp igen, blev matcher mellan två
  datorspelare längre än målet 10–20 minuter: 16,7, 21,3, 21,8, över 22,
  13,3 och 16,7 minuter på frö 1–6. Med ett torn som byggs en gång blir
  det 16,7, 19,1, 19,1, 16,5, 13,3 och 16,4.
- **Matcherna mellan två datorspelare har blivit längre** och två av sex
  ligger nära gränsen: före tornen 13,7, 15,2 och 15,7 minuter på frö
  1–3, nu 16,7, 19,1 och 19,1. Balanstestet (under 20 minuter på frö 1–3)
  går igenom med liten marginal. Vill man ha marginalen tillbaka får
  vågorna bli större, tornet svagare eller målet längre; det är ett
  balansbeslut som inte är taget.
- **Datorspelarens anfallare river torn som når dem.** Det stod inte i
  uppdraget. Utan det gick vågorna förbi tornen mot Storidet och blev
  beskjutna hela vägen. Fiendekrigare i närheten går fortfarande före.
- **Spelarens egna enheter svarar inte själva på ett torn.** En
  Ramkrigare anfaller av sig själv bara fiendeenheter inom 6 rutor, inte
  byggnader. Står den inom ett fientligt torns räckvidd blir den
  beskjuten tills spelaren ger den en order.
- **Tornet väljer alltid den närmaste**, vare sig det är en Samlare eller
  en Ramkrigare, och skjuter inte på byggnader.
- **Pilen träffar alltid** om målet finns kvar: den följer sitt mål. Inga
  missar, och ingen annan kan träffas.
- **Ingen skytt syns på tornet.** Tornet skjuter av sig självt och
  behöver ingen besättning.
- **Räckviddsringen visas bara för egna torn** (markerade eller under
  placering). Ett fientligt torns räckvidd visas inte.
- **Byggmenyn har vuxit.** Sju knappar ryms inte på en rad: två rader på
  en skärm som är 1280 px bred, och fyra rader på en telefon på högkant,
  där menyn då tar 296 av 844 px och skymmer den markerade Samlaren (se
  `vakttorn-telefon.png`). Steg 3–5 lägger till fler byggnader. Menyn
  behöver delas upp (flikar eller sidor) innan dess; det är inte gjort
  och inte beslutat.
- **Miljöns atlas är snart full.** Pil och splitterstjärna ligger där, och
  den är nu 256×249 px mot testets gräns 512×256 (60 kB + 10 kB mask).
  Nästa tillägg gör den bredare.
- **Inte mätt:** bilder per sekund med många pilar i luften.
- **Inte prövat:** en riktig telefon.
- **Inget ljud**, som i resten av spelet.

**Testresultat**

- Vitest: 724 av 724 (40 nya: tornets skjutande, projektilens bana,
  datorspelarens torn, texterna och byggmenyn)
- Playwright: 145 av 145 i normal fart (7 nya i `tower.spec.ts`), och 145
  av 145 med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.

**Äldre tester som ändrades, och varför**

- **Byggmenyns tester** (`commandPanel.test.ts`,
  `phase6-building.spec.ts`) väntar sig nu knappen "Bygg Vakttorn".
- **`phase9-ai.spec.ts`** jämför datorspelarens minne exakt; det har fått
  fältet `towersPlaced`.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Beslut och lärdomar**

- **Projektiler i speltillståndet, inte i ritningen.** Skadan kommer när
  pilen landar, och pilen följer målet. Därför ligger den i
  `state.projectiles` med allt annat, och en match är fortfarande helt
  bestämd av sitt frö.
- **En skärmdump av något som varar en halv sekund kräver stillastående
  tid.** Pilen hann landa mellan frågan "finns en pil?" och bilden.
  Skärmdumpsskriptet pausar nu sidans klocka (Playwrights `page.clock`)
  och släpper fram en bildruta i taget. Första försöket installerade
  klockan utan att pausa den, och gav bilder utan pilar som såg ut som
  ett fel i spelet.
- **En beskuren bilds mitt är inte bildrutans mitt.** Splitterstjärnan
  hamnade 30 px snett tills dess mittpunkt räknades på det som är kvar
  efter beskärningen.

### Björnrasen komplett, steg 1: Lagning (2026-11-15)

Användaren: "Vi gör björnrasen komplett innan nästa ras. Ett steg i
taget, STANNA efter varje steg och visa skärmdumpar. Alla värden i
datafilerna. Grafik via figurpipelinen enligt skalstandarden." Fem steg:
lagning, vakttorn, smedja, skyttebana med distansenhet, palissad och
port. Det här är steg 1. Steg 2–5 är inte påbörjade.

**Skärmdumpar:** `docs/screenshots/lagning-skadenivaer.png` (Storidet
ryker vid 42 % liv, Visthuset brinner vid 18 %), `lagning-arbete.png`
(tre Samlare lagar Visthuset; knappen "Laga" visar "ca 27 trä, Visthus,
32 % liv"), `lagning-narbild.png` (närbild av samma), `lagning-slut-pa-
tra.png` (meddelandet och röd träsiffra), `lagning-telefon.png` (menyn
med sex knappar på en 390 px bred skärm) och
`lagning-rok-eld-hammare.png` (pipelinens bilder av rök, eld och
hammare).

**Värden (förslag, väntar på godkännande)** i `src/data/repair.ts`,
`src/data/buildings.ts`, `src/data/ai.ts` och `src/data/ui.ts`

| Värde | Förslag | Varför |
|---|---|---|
| Full lagning kostar | 50 % av träet i priset | Uppdraget: "ca halva byggkostnaden" |
| Storidet räknas som | 300 trä (full lagning 150) | Det har inget pris; 150 trä för 1500 liv är samma 10 liv per trä som Visthuset |
| Takt, en Samlare | 6 liv per sekund | Nybygge ger 9–18 liv per sekund och Samlare |
| Varje ytterligare Samlare | 60 % av den förra | 2 gör 1,6, 3 gör 1,96, aldrig 2,5 |
| Rök / eld | under 50 % / under 25 % liv | Uppdraget |
| Datorspelaren lagar under | 90 % liv, med 2 Samlare, minst 20 trä | Småskador kostar mer i gångtid än de ger |

Vad en full lagning kostar och tar för en ensam Samlare:

| Byggnad | Liv | Trä | Tid | Nybygge |
|---|---|---|---|---|
| Storide | 1500 | 150 | 250 s | – |
| Krigshall | 700 | 75 | 117 s | 150 trä, 35 s |
| Visthus | 400 | 40 | 67 s | 80 trä, 20 s |
| Fiskehytta | 350 | 50 | 58 s | 100 trä, 25 s |
| Ide | 300 | 15 | 50 s | 30 trä, 15 s |
| Odling | 200 | 30 | 33 s | 60 trä, 20 s |

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Samlare lagar skadade egna byggnader med högerklick/order | Klar | Kommandot `repair`; högerklick, tryck och knapp |
| Kostar trä i proportion till lagat liv, ca halva byggkostnaden | Klar | Träet dras ett i taget under arbetet |
| Slut på trä pausar med ett meddelande | Klar | "Slut på trä – lagningen väntar", röd träsiffra, 2,5 s |
| Långsammare än nybygge | Klar | 6 liv/s mot 9–18; ett test kräver det för varje byggnad |
| Flera Samlare lagar snabbare, avtagande | Klar | 1 / 1,6 / 1,96 |
| Använder hammarslaget | Klar | Samma animation som bygget, vänd mot byggnaden |
| Ställer sig på lediga platser runt byggnaden | Klar | En egen ruta var intill fotavtrycket |
| Rök under 50 %, eld under 25 % | Klar | Bilder från pipelinen |
| Markören/knappen visar när lagning är möjlig | Avviker | Markören finns bara med mus; se nedan |
| Datorspelaren lagar när basen inte är under attack | Klar | |
| Enhetstester för kostnad, hastighet och avbruten lagning | Klar | `repair.test.ts`, 24 tester |
| Byggmenyn visar kostnad och beskrivning | Klar | Knappen "Laga" visar kostnad och vilken byggnad |

**Vad som gjordes**

- **Simulering:** `src/sim/systems/repair.ts` med uppgiften `RepairTask`,
  kommandot `repair`, händelsen `repairPaused` och fältet
  `Building.repairCredit`. Se arkitekturdokumentet.
- **Datorspelaren:** punkten `repair` mellan byggen och sysslolösa
  arbetare.
- **Gränssnitt:** order med högerklick och tryck, knappen "Laga" sist i
  Samlarens meny, hammarmarkör, meddelande, text i markeringspanelen
  ("Lagar Visthus", "Lagar Visthus – väntar på trä").
- **Grafik:** tre rökpuffar, fyra eldbilder och en hammare i pipelinen
  (`lib/nature.py`, `scenery/scenery.toml`), i miljöns atlas. `DamageView`
  ritar dem; reglerna är rena funktioner i `effects/damage.ts`.

**Saknas eller avviker**

- **Värdena är förslag.** Inget av dem är godkänt.
- **Markören syns inte på pekskärm**, där det inte finns någon pekare.
  Där är det knappen "Laga" som visar att lagning är möjlig. Ett tryck
  på en skadad byggnad med Samlare markerade lagar den.
- **Markören går inte att visa i en skärmdump.** En headless-webbläsare
  tar inte med muspekaren. Testet kontrollerar att spelytans CSS-markör
  är hammarbilden över en skadad byggnad och standardpekaren annars.
  Bilden finns i `lagning-rok-eld-hammare.png`.
- **Knappen "Laga" väljer närmaste skadade byggnad**, räknat från den
  först markerade Samlaren. Vill man laga en annan klickar man på den.
- **Bara trä.** Alla byggnader kostar bara trä i dag. Får en byggnad ett
  pris i mat räknas bara dess trädel.
- **En lagande Samlare går inte och hämtar trä** när det tar slut. Den
  står kvar och väntar. Datorspelarens Samlare tas av arbetet och samlar.
- **Efter lagningen blir Samlaren sysslolös.** Den går inte tillbaka till
  det den gjorde före. Undantag: efter en Odling eller Fiskehytta börjar
  den arbeta där.
- **En skadad Odling eller Fiskehytta lagas först.** Högerklick med
  Samlare markerade ger lagning, inte arbete, så länge byggnaden är
  skadad. Är träet slut väntar Samlaren i stället för att arbeta.
- **Tre Samlare lagar fortare än en Ramkrigare skadar.** En Ramkrigare
  gör 8,3 skada per sekund mot en byggnad; tre Samlare lagar 11,8 liv
  per sekund (en lagar 6). En ensam angripare river alltså inte ett hus
  som tre Samlare lagar, så länge träet räcker. Det är ett balansval som
  följer av förslaget 6 liv per sekund.
- **Rök och eld sitter inte efter husets form.** Platserna räknas ur
  fotavtrycket och takhöjden, inte ur varje hus egen modell, så en eld
  kan sitta några pixlar utanför takytan. På en Odling, som ligger
  platt, stiger röken ur åkern.
- **Rök, eld och hammare ligger i miljöns atlas**, inte i en egen. Den
  växte från 256×217 till 256×242 px (27 till 35 bilder, 55 till 68 kB).
  Testets gräns är 512×256.
- **Rökens och eldens rörelse räknas ur klockan** (tre puffar per
  rökpelare som stiger och tunnas ut), inte ur renderade animationer.
  Bilderna är från pipelinen; rörelsen är spelets.
- **Datorspelaren lagar en byggnad i taget** och slutar när en fiende är
  inom 12 rutor från Storidet, också om den skadade byggnaden står långt
  från striden.
- **Texten på Fiskehyttans knapp är kortad** från "Fiske vid vatten, 3
  Samlare" till "Vid vatten, 3 Samlare". Den gamla var bredare än
  knappens textyta och stack ut redan förut; med sex knappar i rad blev
  knappen 151 px bred i stället för 160, och texten gick in i nästa
  knapp (syntes i skärmdumpen).
- **Ny testkrok `setLife`**, som sätter livet på en byggnad direkt. Den
  går förbi kommandona, som `spawnUnit` redan gör, och finns bara i
  testläge.
- **Inte mätt:** bilder per sekund med många skadade byggnader. Varje
  skadad byggnad i bild ritar 6–9 rökpuffar och 2–3 eldar.
- **Inte prövat:** en riktig telefon.
- **Inget ljud**, som i resten av spelet.

**Testresultat**

- Vitest: 684 av 684 (49 nya: lagningens kostnad, takt, platser och avbrott,
  datorspelarens lagning, skadans regler, knappen, texterna och
  hammarslaget)
- Playwright: 138 av 138 i normal fart (9 nya i `repair.spec.ts`), på det
  slutliga bygget. Med webbläsaren nedbromsad 8 gånger: 137 av 138 i hela
  körningen. Det som föll var det nya testet av "slut på trä", som
  frågade efter meddelandet för sent (se nedan); efter rättning går
  `repair.spec.ts` igenom nedbromsat, 9 av 9. Hela den nedbromsade
  körningen är inte gjord om efter rättningen
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.
- Matcher mellan två datorspelare: 13,7, 15,2 och 15,7 minuter på frö
  1–3, samma som före lagningen. Datorspelarna lagar aldrig i de
  matcherna: ingen byggnad skadas mer än 10 % före slutanfallet, och då
  är basen under attack tills den faller. Datorspelarens lagning prövas
  därför i egna tester, där en byggnad skadas i fred

**Äldre tester som ändrades, och varför**

- **Byggmenyns tester** (`commandPanel.test.ts`, `phase6-building.spec.ts`,
  `phase10-touch-start.spec.ts`) väntar sig nu knappen "Laga" efter
  byggknapparna.
- **Fiskehyttans knapptext** i tre tester, se ovan.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Fel som hittades av den nedbromsade körningen**

- **Ett meddelande kunde vara slut innan det hade visats.** Meddelandet
  under resursraden (2,5 s) räknade sin tid från bildrutan *före* den
  som först visade det. Kom meddelandet efter ett långt uppehåll mellan
  två bildrutor var tiden redan ute. Blinkningarna hade samma fel och
  rättades i Fiskehyttans steg; nu börjar också meddelandets tid med
  bildrutan som först visar det (`UiScene.noticePending`). Felet gällde
  även de äldre meddelandena om befolkning.
- **Testet frågade för sent.** Mellan händelsen och frågan låg ett
  långsamt anrop, och nedbromsat tog det mer än 2,5 s. Testet låter nu
  sidan anteckna vilka meddelanden som visas, bildruta för bildruta
  (`recordNotices`), som `recordFlashes` redan gör för blinkningarna.

**Beslut och lärdomar**

- **Trä i heltal, liv i bråkdelar.** 6 liv per sekund är 0,3 per steg,
  och ett trä köper 7–20 liv. Betalningen går därför ett trä i taget, och
  det som är betalt men inte lagat väntar på byggnaden. Det första
  försöket jämförde flyttal rakt av och betalade ett trä för tidigt efter
  200 steg; jämförelserna har nu en marginal.
- **Rök som ser ut som rök** kräver rundare klumpar än resten av miljön:
  med samma kantiga form som klipporna såg puffarna ut som stenar.

### Befolkningstaket höjt till 200 (2026-11-14)

Användaren: "Uppdatera maxtaket till 200 i population."

- `POPULATION_CONFIG.hardCap` i `src/data/population.ts`: 50 → 200. Det
  är den enda ändringen i spelet. Taket nås med Storidet och 39 Iden
  (39 × 30 = 1170 trä).
- Meddelandet lyder nu "Befolkningstaket 200 är nått"; talet kommer ur
  datan.
- Befolkningstesterna hade talet 50 inskrivet på tre ställen (nio Iden
  för att nå taket). De räknar nu ut antalet hus ur datan.
- GDD:t avsnitt 4, 6, 13 och 14 och arkitekturdokumentet är ändrade.

**Saknas eller avviker**

- **Datorspelaren påverkas inte.** Den slutar vid 20 soldater och sina
  arbetare och kom aldrig upp i 50.
- **Inte mätt: prestanda med 200 enheter per sida.** Med 123 Samlare
  (`?stress=120`) ger mjukvarurenderingen 14 bilder per sekund vid
  basen. 400 enheter på kartan är inte prövat, varken för ritningen
  eller för simuleringen (vägsökning och kollision).
- **Inte prövat i webbläsare:** hur räknaren ser ut med "200/200".
  Texten börjar 272 px in och blir uppskattningsvis 145 px bred, två
  tecken längre än "50/50". På en skärm smalare än cirka 420 px
  (telefon på högkant) räckte bredden inte heller förut.

### Miljön får bilder, korgen rätt last och starten blir rättvis (2026-11-14)

Användaren: "Ersätt de sista platshållarna med grafik från
figurpipelinen, enligt skalstandarden och samma stil som byggnaderna."
Fem punkter: (1) träd, bärsnår, klippor och grottor, med varianter och
källor som syns minska, (2) vatten och strand med mjuk övergång och
igenkännliga fiskeplatser, (3) rätt last i korgen, (4) rättvis start för
alla frön, med test, (5) rätta raden här om att Idet väntar på
granskning.

**Skärmdumpar:** `docs/screenshots/miljo-karta.png` (hela kartan,
standardfröet, utan dimma, i halv storlek), `miljo-strand-fiskare.png`
(närbild: Fiskehytta på den nya stranden med tre fiskare; den tredje
står bakom hyttan och ritas blekt genom taket), `miljo-strand.png`
(samma strand med basen runt om), `miljo-fiskeplatser.png` (samma hytta
utan fiskare, så att platsernas märken syns) och `miljo-resurser.png`
(två stubbar, två bärsnår utan bär och två med). Pipelinens
förhandsbilder ligger i `assets/previews/scenery/`.

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Träd, bärsnår, klippor och grottor från pipelinen | Klar | 12 föremål i `scenery.toml`, samma kamera, ljus och kontur som byggnaderna |
| 1. Minst tre varianter av träd och klippor | Klar | Två granar och ett lövträd; tre klippor. Rutans koordinater väljer |
| 1. Bärsnår med och utan bär | Klar | Tre lägen: fullt, få bär (högst hälften kvar), utan bär (tomt) |
| 1. Träd som blir stubbe | Klar | Stubben är 6 px hög och bara bild, se avvikelser |
| 2. Vatten och strandlinje med mjuk övergång | Avviker | Ritat i pipelinens Python, inte renderat i Blender. Inte animerat |
| 2. Fiskeplatser går att känna igen | Avviker | Märks ut vid färdiga Fiskehyttor, inte på stränder utan hytta |
| 3. Korgen visar bär, fisk och säd | Klar | Och ved som förut. Se avvikelsen om vilka animationer |
| 4. Likvärdig tillgång till vatten, trä och bär, alla frön | Klar | Egen damm vid varje startplats; kartan är punktspeglad |
| 4. Test | Klar | `src/sim/map/fairStart.test.ts`, 40 frön |
| 5. Raden om Idet | Klar | Se "Nuläge" och sist i den här loggen |
| Mät fps med `?stress=120` före och efter | Klar | Se tabellen |
| Håll atlasens storlek nere och rapportera den | Klar | 256×217 px, 55 kB |

**Vad som gjordes**

- **Pipelinen.** `build.py --scenery` bygger miljön: `scenery.py`,
  `lib/nature.py` (gran, lövträd, stubbe, buske, klippblock, grotta,
  fiskeplats), `lib/ground.py` (vatten och strand) och
  `scenery/scenery.toml`. Skalstandarden har fått höjder för miljön
  (`[scale.scenery_height]` i `game.toml`): träd 58–96 px, buskar 13–29,
  klippor 16–48, grotta 29–51, det som ligger kvar högst 19. Bygget
  vägrar ett föremål utanför sitt spann.
- **I spelet.** `MapView` är omskriven: gräs, vatten med strandbitar,
  stående föremål och det som ligger kvar. `CaveView` ritar grottan med
  bild och vimpel i ägarens färg. Reglerna (vilken bild en ruta får)
  ligger som rena funktioner i `src/render/scenery/scenery.ts`.
- **Korgen.** Samlaren har fyra laster: ved, bär, fisk och säd. Vad en
  enhet bär står i `Unit.carryLoad` i simuleringen, eftersom bär, fisk
  och säd alla är mat i lagret.
- **Rättvis start.** Kartgenereringen lägger en damm på 9 rutor 7–11
  rutor från varje startplats och håller marken runt den öppen. En karta
  godkänns bara om det finns plats för en Fiskehytta med alla tre
  fiskeplatserna inom 13 rutor från startplatsen, prövat med spelets
  egna regler för hyttan. På standardkartan står hyttan nu 8 rutor från
  Storidet med tre fiskeplatser; förut gav närmaste strand en.
  Likvärdigheten mellan sidorna kommer av att kartan är punktspeglad:
  testet kontrollerar att båda har exakt lika många träd och bärsnår
  inom 8, 12, 16 och 24 rutor och hyttplats på samma avstånd.

**Prestanda** (`?stress=120`, headless Chromium med mjukvarurendering,
1280×720, tre mätningar om 3 s per läge; gamla och nya bygget mätta
direkt efter varandra på samma maskin)

| Läge | Före | Efter | Skillnad |
|---|---|---|---|
| Vid basen, bilder per sekund | 15,3 | 13,8 | −10 % |
| Mitt på kartan, bilder per sekund | 9,5 | 9,7 | +2 % |
| Vid basen, processorn bromsad 4 gånger | 9,6 | 9,1 | −5 % |
| Mitt på kartan, bromsad 4 gånger | 7,0 | 7,3 | +4 % |
| Laddning | 1294 ms | 1197 ms | −7 % |

- Vid basen står skogen tätast, och där kostar bilderna: ett träd är en
  bild på cirka 4100 px² där platshållaren var en liten triangel.
- Två åtgärder togs efter en första mätning som visade −16 till −25 %
  vid basen: skuggorna beskärs till en ellips vid foten (ett träds bild
  gick från cirka 6200 till 4100 px²), och föremål utanför kamerans bild
  döljs. På hela kartan står 678 föremål.
- Talen gäller mjukvarurendering, där ytan som ritas avgör. De säger
  inte hur en telefon med grafikkort beter sig. Inte mätt på telefon.

**Atlasernas storlek**

| Atlas | Före | Efter |
|---|---|---|
| Miljön (ny) | – | 256×217 px, 27 bilder, 47 kB + 8 kB mask |
| Björnarbetaren | 1024×1016 px, 1032 bilder, 1610 kB + 644 kB mask | 1024×990 px, 1176 bilder, 1576 kB + 644 kB mask |
| Alla PNG i bygget | 4785 kB | 4805 kB (+20 kB, +0,4 %) |

Arbetarens atlas blev mindre trots två laster till, eftersom en last nu
bara har bilder för de animationer där den kan förekomma. Krigarens,
tigerns och de sex byggnadernas atlaser byggdes om och har oförändrade
bilder byte för byte; krigarens och tigerns JSON-filer fick en ny tom
rad i metadatan (`layerAnimations`).

**Saknas eller avviker**

- **Gräset är kvar som enfärgad romb med rutnät.** Uppdraget nämnde
  inte gräset, och rutnätet behövs för att se rutorna vid placering.
- **Vatten och strand är inte renderade i Blender** utan ritade av
  pipelinens Python (numpy) direkt i rutans form, för att bitarna ska
  passa pixelexakt mot varandra. De är deterministiska och görs utan
  extern tjänst, men "med kod i Blender" stämmer inte för dem.
- **Vattnet rör sig inte.** Tre stillbilder med olika vågstreck.
- **Fiskeplatser märks bara ut vid en färdig Fiskehytta som spelaren
  ser.** En fiskeplats finns först när en hytta når stranden, så en
  strand utan hytta har inga märken. Under placering visas platserna
  med ringar som förut. Märkena räknas om var 20:e bildruta, så de kan
  komma upp till en tredjedels sekund sent.
- **Stubbar och tomma buskar är bara bild.** Simuleringen ser gräs:
  enheter går över dem, det går att bygga på dem, och de sparas inte i
  speltillståndet. Bilden tas inte bort när något byggs på rutan. Inte
  prövat: hur en stubbe ser ut under en Odling, som ligger platt.
- **Stubben är liten** (6 px hög) och skyms lätt av träden framför.
- **En last ritas bara när Samlaren står, går eller gör lastens eget
  arbete.** Bygger en Samlare med fisk i korgen syns korgen tom medan
  den hamrar. Lasten finns kvar och syns igen när den går.
- **Trädets klickruta når inte ända upp i toppen.** Den slutar cirka
  8 px under spetsen och är smalare än kronan (34–40 px), så att rutan
  bakom ett träd går att klicka på. Ett klick på spetsen eller i kronans
  ytterkant går till marken bakom.
- **Grottan har kvar sin räknare som text** (`0/12`) ovanför bilden.
- **Alla kartor har ändrats.** Dammen läggs före de slumpade fläckarna,
  så varje frö ger en annan karta än förut. Äldre skärmdumpar visar den
  gamla standardkartan.
- **Datorspelaren bygger nu Fiskehytta på alla prövade frön** (1–4),
  eftersom det alltid finns vatten nära. Matcher mellan två datorspelare tar
  13,7, 15,2 och 15,7 minuter på frö 1–3 (målet är 10–20).
- **Ett balanstest är uppmjukat.** "Sex Ramkrigare slår tillbaka första
  vågen" krävde minst fem kvar på frö 1–3. På de nya kartorna förlorar
  försvararna två på frö 3. Testet prövar nu frö 1–6 och kräver minst
  fyra kvar på varje och minst fem i snitt. Vågens storlek (4) och alla
  stridsvärden är orörda. Grundorsak: var striden står beror på
  terrängen runt basen, och den är ny.
- **Bilder per sekund vid basen sjönk 10 %** i mjukvarurendering, se
  ovan.
- **Den gemensamma pipelinen ändrades** (`build.py`: lager per
  animation, `--scenery`; `lib/armor.py`: två laster till).
- **Platshållarformerna för enheter och byggnader finns kvar i koden**
  som reserv. Miljöns platshållare (trianglar, cirklar, grottkullen) är
  borttagna.

**Testresultat**

- Vitest: 635 av 635 (33 nya: rättvis start, kartgenerering, last,
  miljöns regler och atlas, datorspelarens fiske)
- Playwright: 129 av 129 i normal fart (8 nya i `scenery.spec.ts`).
  Med webbläsaren nedbromsad 8 gånger: 127 av 129 i hela körningen.
  De två som föll gick över sin tidsgräns på 30 s (se nedan); efter
  rättning går de igenom nedbromsat på 18,5 s och 8,3 s. Hela den
  nedbromsade körningen är inte gjord om efter rättningen
- Lint och typkontroll utan anmärkning. Inga konsolfel, varken i
  testerna eller när skärmdumparna togs.

**Äldre tester som ändrades, och varför**

- **Balanstestet om första vågen**, se ovan.
- **Kartgenereringens tester:** avståndet från startplats till vatten är
  nu minst 7 rutor (dammen), inte 10, och reservkartan har två dammar.
- **Datorspelarens tester:** fältet prövas nu på en karta utan vatten;
  ett nytt test prövar att den bygger hytta vid dammen.
- **Atlastestet för arbetaren** läser lagren med sina animationer.
- **Klicktesterna** (`picking.test.ts`) använder den nya klickrutan.
- **`characters.spec.ts`:** lagret heter `load_berries`, inte
  `load_food`.
- **`phase3-units.spec.ts`:** ett test antog öppen mark runt en fast
  ruta vid basen. På den nya kartan står träd där. Hjälpfunktionen
  söker nu en ruta med öppen mark runt om som inte ligger bakom ett hus.
- **`buildings.spec.ts`, byggstadierna:** testet väntade på en bildruta
  per två simuleringssteg. Nedbromsat tog det 25–29 s redan före den här
  ändringen och 30,7 s nu, eftersom miljön gör varje bildruta lite
  dyrare. Det tar nu fem steg per bildruta. Varje stadium varar cirka
  200 steg, så inget missas.
- **`scenery.spec.ts`, varianterna (nytt test):** frågade sidan om en
  ruta i taget, över 200 anrop, vilket nedbromsat tog 30,5 s. Det läser
  nu alla rutor i ett anrop.
- Inget test är avstängt, och ingen tidsgräns är höjd.

**Beslut och lärdomar**

- **Raden om Idet (punkt 5).** "Nuläge" sa att Idet väntade på
  användarens granskning efter att pull request 16 hade mergats. Samma
  sak hände med pull request 15. Grundorsak: raden skrivs i samma
  ändring som den beskriver, alltså före mergen, och ingen ändring
  följer som rättar den. "Nuläge" säger därför inte längre om den
  senaste ändringen är mergad; det står i GitHub.
- **Genomskinliga pixlar kostar.** Den renderade skuggan gjorde ett träds
  bild hälften större utan att synas mer än en ellips vid foten.
- **Phasers Blitter ritar en beskuren bild från bildens hörn**, inte
  från fästpunkten, så `MapView` lägger till beskärningens förskjutning
  själv.

### Idet får ett riktigt hus (2026-11-14)

Användaren: "Ide saknar fortfarande ett ordentligt hus, skapa det."
Pull request 15 (Fiskehyttan) mergades först, på användarens begäran.
Idets hus är pull request 16, mergad 2026-11-14 på användarens begäran.

**Skärmdumpar:** `docs/screenshots/ide-stadier.png` (tre Iden bredvid
Storidet: färdigt, halvbyggt och nyss påbörjat), `ide-narbild.png`
(närbild av de tre stadierna), `ide-fardiga.png` (tre färdiga Iden,
räknaren 3/20) och `ide-placering.png` (Idets bild vid placering).
`assets/previews/bear_den/` har pipelinens förhandsbilder, och
`assets/previews/overview.png` visar Idet bland övriga byggnader i
verklig skala.

**Vad som gjordes**

- `tools/blender/buildings/bear/den.toml`: en låg timmerstuga under ett
  djupt halmtak som går nästan ned till marken, med nocken och en vimpel
  i lagfärg. I gaveln sitter dörren och två fönster med ljus inifrån.
  Genom taket går en stenskorsten, och på gården ligger en vedtrave och
  står en bikupa av halm. Storleksklass `small`: taket är 75 px mot
  kravet 64.
- Tre byggstadier som för övriga hus: stomme, väggar med takstolar, och
  det färdiga huset.
- Halmtaket är bostadens kännetecken. Hallarna har skiffertak, så Idet
  går att skilja från Visthuset och Fiskehyttan på färg och form.
- Två nya delar i `lib/structures.py`: fönster och bikupa. Halmens och
  ljusets färger står i `den.toml`, inte i den gemensamma stilen.
- I spelet: `BUILDING_ART.ide`, och klickhöjden (`BUILDING_VISUALS.ide`)
  höjd från 22 till 46 px så att den följer det nya huset.

**Saknas eller avviker**

- **Idet är högre än blocket var** (75 px mot 22), så det skymmer mer.
  Enheter bakom det ritas blekt, som bakom övriga hus.
- **Fönstren lyser alltid.** Spelet har ingen natt, och ljuset hör till
  bilden.
- **Platshållarblocken finns kvar i koden** som reserv för en byggnadstyp
  utan bild. Ingen byggnadstyp använder dem längre.
- **Den gemensamma pipelinen fick tillägg** (fönster och bikupa). Alla
  övriga atlaser byggdes om och är oförändrade byte för byte.
- **En rad i den här loggen var inaktuell på `main`:** den sa att pull
  request 15 väntade på merge efter att den hade mergats. Rättad här.

**Testresultat**

- Vitest: 602 av 602 (3 nya, för Idets atlas)
- Playwright: 121 av 121 i normal fart. Med webbläsaren nedbromsad 8
  gånger: 120 av 121 i hela körningen; det sista (se nedan) gick sedan
  igenom 4 av 4 gånger med längre tidsgräns
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Äldre tester som ändrades, och varför**

- **Testet "hela vägen" fick längre tidsgräns.** Det laddar spelet tre
  gånger, och i den nedbromsade webbläsaren tar varje laddning cirka 7 s
  (1,3 s i normal fart). Testet har därför legat nära gränsen på 30 s
  länge: 25–27 s i de tre senaste nedbromsade körningarna och 31 s nu.
  Mätt mot spelet före ekonomibyggnaderna har laddningen gått från 6,7
  till 7,0 s nedbromsat; stridens längd i testet är oförändrad (438
  steg). Testet har nu `test.slow()`, som dimtestet redan hade av samma
  skäl. Inget test är avstängt.
- Befolkningstestet väntade sig att Idet saknade bild. Det kontrollerar
  nu att det färdiga Idet ritas från sin atlas i spelarens färg.
- Atlastestet "även den minsta byggnaden är tydligt högre än en krigare"
  prövar nu alla tre små hus, inte bara Visthuset.

### Ekonomibyggnader, steg 2: Fiskehytta (2026-11-14)

Användaren godkände Odlingens startvärden, bad Claude merga pull request
14 först och sedan gå vidare med steg 2.

**Skärmdumpar:** `docs/screenshots/fiske-ogiltig.png` (hyttan inåt land:
röd, med texten "Måste stå intill vatten"), `fiske-giltig.png` (hyttan
vid vatten: grönt fotavtryck, "3 fiskeplatser" och en ring på varje
plats), `fiske-arbete.png` (tre Samlare fiskar vid en färdig hytta) och
`fiske-narbild.png` (närbild av två fiskare med spö).

**Användarens svar (2026-11-14):** värdena är godkända, hyttan ska vägras
där den inte ger någon fiskeplats, och Claude ska bevaka pull request 15.

**Värden (godkända)**

| | Fiskehytta | Odling | Bärsnår |
|---|---|---|---|
| Kostnad | 100 trä | 60 trä | – |
| Byggtid, 1 Samlare | 25 s | 20 s | – |
| Liv | 350 | 200 | – |
| Yta | 2×2 rutor, intill vatten | 2×2 rutor | 1 ruta |
| Samlare samtidigt | upp till 3 | 1 | upp till 4 |
| Tid per mat | 1,6 s | 2,5 s | 1 s |
| Mat per minut och Samlare, utan gångväg | 37,5 | 24 | 60 |
| Uppmätt med gångväg (sex frön) | 33–38 | 20–22 | 45–55 |
| En full byggnad ger | 100–112 mat/min | 20–22 mat/min | – |

**Avstämning mot uppdraget, steg 2**

| Punkt | Status | Kommentar |
|---|---|---|
| Får bara placeras intill vatten | Klar | Minst en ruta av fotavtrycket ska ha vatten sida vid sida. `shore: true` i `BUILDING_DEFS` |
| Ogiltig plats: förhandsvisningen i rött med en kort förklaring | Klar | Byggnadens bild visas nu vid placering, röd där den inte får stå, med "Måste stå intill vatten", "Platsen är upptagen" eller "Outforskad mark". Gäller alla byggnader |
| Avlämningsplats för fisk | Klar | Fiskarna bär fångsten till hyttan (`deliverTo: 'here'`). Hyttan tar inte emot bär eller trä |
| Fasta fiskeplatser längs stranden nära hyttan, samma system som arbetsplatser | Klar | Samma `GatherTask.place` som vid träd och bärsnår; en Samlare per ruta |
| Inga båtar, ingen vägsökning på vatten | Klar | Vatten är alltid ett hinder. Ett test kontrollerar att ingen står på vatten |
| Snabbare än odling, långsammare än bär | Klar | 37,5 mot 24 och 60 mat/min utan gångväg |
| Begränsat antal fiskeplatser per hytta | Klar | Högst 3, och aldrig längre än 3 rutor från hyttan |
| AI:n bygger fiskehytta om den har vatten inom räckhåll | Klar | Inom 18 rutor från Storidet, högst en hytta |
| Enhetstester för placeringsregeln och produktionen | Klar | `src/sim/systems/fishing.test.ts`, 32 tester, och ett AI-test |
| Grafik via figurpipelinen enligt skalstandarden | Klar | `buildings/bear/fishery.toml` (klass `small`, tak 69 px mot kravet 64), metspö och animationen `fish` |
| Syns i byggmenyn med kostnad och kort beskrivning | Klar | "Bygg Fiskehytta / 100 trä / Fiske vid vatten, 3 Samlare" |
| Alla värden i datafilerna | Klar | `BUILDING_DEFS.fiskehytta`, `AI_CONFIG.fishing`, `STRINGS` |
| Tester gröna, inga konsolfel, skärmdumpar | Klar | Se "Testresultat" |
| progress.md, architecture.md och GDD:t uppdaterade | Klar | GDD avsnitt 4, 6, 8, 10 och 13 |

**Så fungerar det**

- `WorkDef` har fått `places` (`inside` för Odlingen, `shore` för
  hyttan), `reach` och `deliverTo`. Resten är samma kod som för Odlingen:
  kommandot `work`, högerklick, byggaren börjar arbeta, nästa lediga
  byggnad av samma typ.
- En fiskeplats är en öppen ruta med vatten på någon av fyra sidor,
  högst 3 rutor från hyttan. De tre närmaste gäller.
- Fiskaren står på land, vänd mot vattnet, och rycker upp spöet en gång
  per fisk.

**Fem fel som mätningar och tester avslöjade, och deras grundorsaker**

1. **Fiskare lämnade hyttan och gick till bärsnår.** På frö 1 och 6 låg
   den närmaste strandrutan i en ficka, instängd av träd, klippor eller
   hyttan själv. Platsen valdes ändå, vägen dit blev tom, och koden som
   hanterar "kom inte fram" skickade Samlaren till närmaste källa på
   kartan. Rättat: en fiskeplats räknas bara om Samlaren kan gå dit
   (`reachableTiles`), och en Samlare som inte kom fram försöker samma
   hytta igen innan den söker något annat.
2. **Datorspelaren kunde börja ett bygge den inte kan nå.** På frö 5 låg
   närmaste strandplats bakom skog. Bygget hade aldrig blivit klart, och
   eftersom ett ofärdigt bygge går före allt annat byggande hade
   datorspelaren slutat bygga. Felet fanns i princip för alla byggnader
   men hade inte slagit till, eftersom övriga byggen ligger vid basen.
   Rättat: datorspelaren bygger bara där en av dess Samlare kan gå fram.
3. **Datorspelarens Samlare blev kvar vid bärsnår 25 rutor bort** fast
   hyttan hade en ledig plats, eftersom bara sysslolösa Samlare fick nytt
   arbete. Rättat: den som plockar bär långt från basen flyttas till en
   ledig fiskeplats eller Odling.
4. **Förklaringen kunde avslöja outforskad mark.** När orsakerna till en
   ogiltig plats infördes kontrollerades "platsen är upptagen" före
   "outforskad mark". Spelet hade då sagt om det står något på mark som
   spelaren aldrig har sett. Ett äldre webbläsartest fångade det.
   Rättat: outforskad mark kontrolleras först, och ett enhetstest håller
   fast det.
5. **Det röda talet vid en nekad order kunde utebli på en långsam enhet.**
   Blinkningen varar 300 ms, och tiden räknades från bildrutan *före*
   tryckningen. Tog nästa bildruta längre än så var blinkningen slut
   innan den hade ritats en enda gång. Felet är äldre än det här steget
   och syntes som ett test som föll i ungefär var fjärde körning med
   webbläsaren nedbromsad 8 gånger. Först såg det ut som att testet
   frågade för sent; ett test som noterar blinkningen bildruta för
   bildruta visade att den aldrig kom. Rättat: tiden börjar med den
   bildruta som först visar blinkningen. 24 av 24 nedbromsade körningar
   går nu igenom.

**Val som uppdraget inte avgjorde**

- **Fiskeplatserna visas vid placeringen**: en ring på varje plats och
  antalet under fotavtrycket. Det lades till efter fel 1: på
  standardkartan ger stranden närmast basen bara en fiskeplats som går
  att nå, och det ska spelaren se innan den betalar 100 trä.
- **Byggnadens bild visas vid placering för alla byggnader**, inte bara
  hyttan. Förut visades bara fotavtrycket.
- **Hyttan tar bara emot fisk.** Uppdraget sa "avlämningsplats för fisk";
  bär och trä lämnas alltså inte där.
- **Två hyttor delar på stranden.** En plats är en ruta, så två hyttor
  bredvid varandra får färre platser var.
- **Datorspelaren bygger högst en hytta**, och bara på en strand som ger
  alla tre platser.

**Saknas eller avviker**

- **Hyttan kan byggas där den ger få fiskeplatser.** En plats som ger
  en eller två är tillåten; spelaren ser antalet ("1 fiskeplats"). En
  plats som inte ger någon alls vägras, med texten "Ingen fiskeplats
  här" (tillagt efter användarens svar). På de tio första kartorna finns
  ingen sådan plats, så regeln är prövad i enhetstester men inte i
  webbläsaren.
- **På standardkartan ligger den bästa stranden en bit bort.** Stranden
  närmast spelarens bas (9 rutor) ger en fiskeplats. Skärmdumparna är
  därför tagna på frö 2, där närmaste strand ger tre.
- **Antalet fiskeplatser syns inte på en färdig hytta**, bara vid
  placeringen.
- **Ingen strandgrafik.** Vatten är fortfarande blå rutor, och fiskaren
  står på en vanlig gräsruta. Inget stänk och ingen fisk syns på linan.
- **Korgen visar bär** även för fisk, som för Odlingen.
- **Fiskaren bakom hyttan ritas blekt**, som alla enheter bakom höga
  byggnader. En av tre fiskeplatser hamnar ofta där.
- **Inget meddelande när hyttan är full.**
- **Matcher mellan två datorspelare:** 13,3–20,8 minuter på sex frön,
  samma spann som efter Odlingen. På tre av sex frön bygger båda sidor en
  hytta och en Odling; på de övriga, utan vatten inom räckhåll, fyra
  Odlingar. Frö 6 ligger fortfarande strax över målet 10–20 minuter.
- **Balansen mot en mänsklig spelare är inte speltestad.**
- **Den gemensamma pipelinen fick tillägg:** redskapet metspö, animationen
  `fish` och delarna torkställning och nät. Alla övriga atlaser byggdes om
  och är oförändrade byte för byte.
- **Idet är fortfarande ett platshållarblock.**

**Testresultat**

- Vitest: 599 av 599 (43 nya: 36 för Fiskehyttans regler, övriga för
  datorspelaren, fiskeanimationen, hyttans atlas och outforskad mark)
- Playwright: 121 av 121 (5 nya), även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Äldre tester som ändrades, och varför**

- De två tester som kontrollerar blinkningen vid en nekad order noterar
  den nu inne i sidan, bildruta för bildruta (`recordFlashes`), i stället
  för att fråga efter tryckningen.
- En nekad byggorder anger nu orsaken (`problem`), så tre tester som
  jämförde hela svaret har fått orsaken tillagd.
- Testerna av byggmenyn väntar sig fem knappar.
- AI-testet för Odlingar räknar arbetsplatser för mat i stället för
  antalet Odlingar, eftersom datorspelaren nu kan välja en hytta.
- Atlastestet för Samlaren kontrollerar även `till` och `fish`; `till`
  saknades i listan från steg 1.

**Egna misstag under arbetet**

- Ett ändringsskript avbröts på sin första rad, och ingenting av det togs
  emot. Det upptäcktes direkt eftersom skriptet skrev ut vad som saknades.
  Skripten kontrollerar nu alla ändringar innan någon görs.
- Två nya tester hade fel förväntad ordning på fiskeplatserna, och ett
  webbläsartest antog tre fiskeplatser på en strand som ger en. Testerna
  är rättade; spelet gjorde rätt.

### Ekonomibyggnader, steg 1: Odling (2026-11-14)

Användaren: maten tar slut för snabbt eftersom bärsnåren är ändliga.
Björnarna får ekonomibyggnader, en i taget: först Odling, sedan
Fiskehytta. Efter varje steg ska Claude stanna och visa skärmdumpar.

**Kontrollerna som uppdraget bad om först**

- *Finns Idet och befolkningssystemet?* Ja (pull request 14). Steg 0
  hoppades därför över.
- *Finns vatten och strandlinje på kartan?* Vatten finns på alla åtta
  prövade frön: 34–80 vattenrutor, varav 42–66 öppna gräsrutor gränsar
  till vatten. Närmaste strandruta ligger 9–38 rutor från startplatserna.
  Det finns ingen egen strandterräng och ingen strandgrafik: vatten är blå
  rutor som spärrar vägen. Steg 2 kan alltså byggas på "gräsruta intill
  vatten" utan att kartan ändras, men på vissa frön ligger vattnet långt
  från basen.

**Skärmdumpar:** `docs/screenshots/odling-stadier.png` (byggmenyn med
kostnad och beskrivning, och tre Odlingar i var sitt stadium),
`odling-arbete.png` (Samlaren hackar: fyra bildrutor ur rörelsen),
`odling-tre.png` (tre färdiga Odlingar med var sin Samlare) och
`odling-byggmeny-telefon.png` (byggmenyn i två rader på en 390 px bred
skärm).

**Startvärden (förslag, väntar på godkännande)**

| | Odling | Bärsnår |
|---|---|---|
| Kostnad | 60 trä | – |
| Byggtid, 1 Samlare | 20 s | – |
| Liv | 200 | – |
| Yta | 2×2 rutor | 1 ruta |
| Samlare samtidigt | 1 | upp till 4 |
| Tid per mat | 2,5 s | 1 s |
| Mat per minut och Samlare, utan gångväg | 24 | 60 |
| Uppmätt med gångväg (sex frön) | 20–22, Odlingen intill Storidet | 45–55, snåret 4–6 rutor från Storidet |
| Mängd | tar aldrig slut | 150 per snår |

En Odling ger alltså drygt 40 % av vad samma Samlare får ur bär. De 60
träna motsvarar knappt tre minuters skörd från åkern.

**Avstämning mot uppdraget, steg 1**

| Punkt | Status | Kommentar |
|---|---|---|
| Byggs av Samlare, kostar trä, yta enligt skalstandarden | Klar | 60 trä, 2×2 rutor. Ny storleksklass `plot` utan lägsta höjd, eftersom en åker inte är ett hus |
| En Samlare per Odling | Klar | `work.workers = 1`. Nästa Samlare går till närmaste egna lediga Odling, annars behåller den sin uppgift |
| Mat i oändlighet, tydligt långsammare än bär | Klar | 24 mot 60 mat/min utan gångväg |
| Lämnar maten i närmaste förråd eller huvudbyggnad, som för bär | Klar | Samma avlämningskod som för bär |
| Egen arbetsanimation om pipelinen tillåter | Klar | Ny animation `till` med hacka, 8 bildrutor i 8 riktningar |
| AI:n bygger Odlingar innan bären tar slut | Klar | Börjar när bären inom 14 rutor från Storidet är under 600 mat |
| Enhetstester för produktion och en Samlare per Odling | Klar | `src/sim/systems/farming.test.ts`, 19 tester, och ett AI-test |
| Grafik via figurpipelinen enligt skalstandarden | Klar | `buildings/bear/field.toml`, tre byggstadier och skugga |
| Syns i byggmenyn med kostnad och kort beskrivning | Klar | Alla knappar i kommandopanelen har nu tre rader |
| Alla värden i datafilerna | Klar | `BUILDING_DEFS.odling`, `AI_CONFIG.fields`, `STRINGS.buildingInfo` |
| Tester gröna, inga konsolfel, skärmdumpar | Klar | Se "Testresultat" |
| progress.md, architecture.md och GDD:t uppdaterade | Klar | GDD avsnitt 4, 6, 8, 10 och 13 |

**Så fungerar det**

- En byggnad kan ha `work` i `BUILDING_DEFS`: resurs, antal arbetare och
  sekunder per enhet. Arbetet är samma `GatherTask` som för träd och
  bärsnår, med byggnadens id i `siteId`. Fiskehyttan kan använda samma
  väg.
- Nytt kommando `work` (spelare och AI). Högerklick, eller ett tryck på
  pekskärm, på en egen färdig Odling skickar dit markerade Samlare.
- Odlingen är `walkable`: enheter går över den, och den ritas som mark.
- Samlaren står på åkerns bortre hörnruta, som är bar jord i bilden, och
  hackar tre tag per mat.
- Den som bygger klart en Odling börjar arbeta på den.

**Val som uppdraget inte avgjorde**

- **Man går över en Odling.** Annars skulle en rad åkrar stänga in basen.
  Den kan fortfarande anfallas och rivas.
- **Byggaren börjar arbeta på åkern** när den är klar, så att spelaren
  inte behöver ge två order.
- **En Samlare som inte får plats behåller sin uppgift.** Inget
  meddelande visas.
- **Alla knappar i kommandopanelen fick en beskrivningsrad**, även
  träningsknapparna, så att menyn ser likadan ut överallt. Knapparna blev
  därför 64 px höga mot 48, och radbryts när de inte ryms.
- **AI:ns regel:** en Odling för varje 150 mat som fattas under 600 inom
  14 rutor från Storidet, högst 5.

**Saknas eller avviker**

- **Grödan skymmer inte enheter.** Åkern ritas under allt som står på
  marken. En enhet som går genom säden ser ut att gå ovanpå den, och en
  enhet bakom gärdsgården eller fågelskrämman ritas framför dem.
- **Korgen visar bär.** Samlaren bär hem mat från åkern i samma fyllda
  korg som från bärsnår; det finns ingen egen bild för säd.
- **Inget meddelande när Odlingen är upptagen.** Högerklickar man med en
  andra Samlare händer ingenting synligt, utöver orderringen.
- **Byggplaceringen visar fortfarande bara fotavtrycket**, inte åkerns
  bild. Det gäller alla byggnader sedan tidigare.
- **Idet är fortfarande ett platshållarblock.**
- **Ingen skärmdump av datorspelarens Odlingar.** Regeln prövas av ett
  enhetstest, där bären vid dess bas töms i förväg. I en vanlig match mot
  en spelare som inte gör något är matchen slut innan bären tar slut.
- **Balansen mot en mänsklig spelare är inte speltestad.** Värdena är
  förslag.
- **Matcher mellan två datorspelare blev längre:** 13,3–20,8 minuter (sex
  frön) mot 11,5–15,0 förut. Båda sidor bygger fyra Odlingar i varje
  match, den första efter 1,7–10,8 minuter. Ett av sex frön hamnar strax
  över GDD:ts mål på 10–20 minuter. Balanstesterna går igenom utan
  ändrade värden.
- **En åker bakom en hög byggnad är svår att klicka på.** Klickytan för
  Storidet når upp över tornet, så ett klick på en Odling rakt bakom det
  träffar Storidet. Det gäller allt som står bakom höga byggnader sedan
  byggnaderna fick bilder.
- **Den gemensamma pipelinen ändrades** med tillägg: redskapet hacka i
  `lib/weapons.py`, animationen `till`, fem nya byggnadsdelar i
  `lib/structures.py` och storleksklassen `plot` i `game.toml`. Alla
  övriga atlaser byggdes om och är oförändrade byte för byte.
- **Pull request 14 växer.** Arbetet ligger på samma gren som
  befolkningssystemet, som inte är mergat än, och hamnar därför i samma
  pull request.
- **Steg 2 (Fiskehytta) är inte påbörjat.**

**Testresultat**

- Vitest: 556 av 556 (37 nya: 19 för Odlingens regler, 1 för att
  datorspelaren bygger Odlingar i tid, övriga för byggmenyn, hackrörelsen,
  arbetsordern och åkerns atlas)
- Playwright: 116 av 116 (4 nya), även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Två nya tester föll första gången, och varför.** Testerna för
högerklick och tryck på en Odling lät testhjälpen bygga åkern på första
lediga plats, som låg rakt bakom Storidet. Klickpunkten låg då inom
Storidets klickyta, så klicket träffade Storidet och gav en flyttorder.
Spelet gjorde rätt; testet valde en dålig plats. `buildNearHome` kan nu
bygga framför Storidet, och det gör fälttesterna.

**Äldre tester som ändrades, och varför**

- Testerna av byggmenyn väntar sig fyra knappar och en beskrivningsrad.
- Testet att kommandopanelen står "i höjd med" markeringspanelen jämför
  nu underkanterna, eftersom panelen blev högre.
- Testhjälpen `buildHouse` bygger på en allmännare `buildNearHome`.

### Befolkningssystem (2026-11-14)

Användaren bad om ett riktigt befolkningssystem i stället för det fasta
taket 30. Pull request 13 (byggnaderna i spelet) mergades först, på
användarens begäran.

**Var kom 30 ifrån?** `START_CONFIG.populationCap` i `src/data/setup.ts`.
Värdet lästes på tre ställen: träningskontrollen i `production.ts`,
resursraden i `GameScene` och ett AI-test. Det är borttaget.

**Skärmdumpar:** `docs/screenshots/befolkning-raknare.png` (räknaren vid
start, 3/5), `befolkning-fullt.png` (rött tal och meddelande när platsen
är full) och `befolkning-ide.png` (ett färdigt Ide, räknaren 5/10 och
byggmenyn med "Bygg Ide").

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Datadrivet: huvudbyggnaden ger 5 | Klar | `housing: 5` för Storiden i `BUILDING_DEFS` |
| 1. Ny byggnad, bostad per ras (björnar: Ide), +5, billig, byggs av Samlare, platshållargrafik | Klar | `ide`: 30 trä, 15 s, 2×2 rutor, 300 liv. Block med bokstaven I |
| 1. Hårt tak 50 per spelare | Klar | `POPULATION_CONFIG.hardCap` i `src/data/population.ts` |
| 1. Befolkningskostnad per enhetstyp (alla 1) | Klar | `population` i `UNIT_DEFS` |
| 2. Träning blockeras när platsen är full; kö räknas | Klar | `queueUnit` nekar med `housingFull` eller `populationCap` |
| 3. Förlorad bostad: inga enheter dör, ingen ny tränas förrän plats finns | Klar | Platsen räknas om från befintliga byggnader |
| 4. "Nuvarande/plats" bredvid resurserna; rött tal och kort meddelande | Klar | Rött i 2,5 s; "Ingen plats – bygg ett Ide" eller "Befolkningstaket 50 är nått" |
| 5. AI:n bygger bostäder i tid | Klar | Bygger ett Ide när högst 3 platser är lediga. Ett test mäter att den aldrig står utan plats i 30 s |
| 6. Enhetstester för punkt 1–3 | Klar | `src/sim/population.test.ts`, 21 tester |
| Tester gröna, inga konsolfel | Klar | Se "Testresultat" |
| Skärmdumpar: räknaren, en bostad, meddelandet | Klar | Tagna och granskade |
| Uppdatera progress.md och GDD:t | Klar | GDD avsnitt 4, 6, 7, 8, 10 och 13 |

**Val som uppdraget inte avgjorde**

- **Räknaren visar upptagen plats, kön inräknad.** Med tre enheter och två
  i kö visas 5/5. Annars skulle det stå 3/5 fast träningen nekas.
- **En enhet som redan står i kö tränas klart** även om en bostad
  förstörs under tiden. Bara nya order nekas.
- **Två meddelanden:** ett som säger att man ska bygga ett Ide, och ett
  annat när det hårda taket är nått och fler bostäder inte hjälper.
- **Idets värden** (30 trä, 15 s, 300 liv, 2×2 rutor, synfält 4) är
  Claudes förslag; uppdraget sa bara "billig".
- **AI:ns marginal** är 3 lediga platser.

**Saknas eller avviker**

- **Taket 50 mot tidigare skiss 250.** GDD:t talade om ett maxtak på
  omkring 250 efter MVP:n (användarens tidigare förslag). Det nya
  uppdraget säger 50, och det gäller nu. GDD:t är uppdaterat och den
  gamla siffran står kvar som överstruken historik.
- **Spelet börjar trängre.** Platsen vid start är 5 mot tidigare 30. Med
  tre Samlare från början ryms två till innan det första Idet behövs.
- **Balansen ändrades.** Matcher mellan två datorspelare tar nu 11,5–15,0
  minuter (sex frön) mot 13,2–18,3 förut. Balanstesterna (10–20 minuter,
  försvar mot första vågen) går igenom utan ändrade värden. Balansen mot
  en mänsklig spelare är inte speltestad.
- **Datorspelaren bygger fler bostäder än den behöver** när krigare har
  kapitulerat: den hade plats för 30 med 16–21 enheter i mätningen.
- **Idet har ingen bild**, och ritas som ett blått block bland de nya
  byggnaderna.
- **`?stress=N`** ställer fortfarande ut enheter utan hänsyn till platsen.
- **Befolkningen från grottor** (rekrytering, 50 extra) är inte påbörjad
  och berörs inte.

**Testresultat**

- Vitest: 519 av 519 (21 nya för befolkningsreglerna, 1 nytt för att
  datorspelaren bygger bostäder i tid; 7 äldre anpassade)
- Playwright: 112 av 112 (4 nya), även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.

**Äldre tester som ändrades, och varför**

- Fyra tester i `production.test.ts` byggde på taket 30. De prövar nu
  samma saker mot Storidens plats (5).
- Testerna som tränar fyra Samlare för att få slut på mat bygger först
  ett Ide, eftersom platsen annars tar slut före maten.
- Två tester av byggmenyn väntar sig nu tre knappar.
- Testet av startläget körs utan datorspelare, eftersom den börjar bygga
  sitt första Ide i första steget.
- Testet att en order till motståndarens enhet är verkningslös godtar att
  enheten bygger, inte bara att den samlar.

**CI föll en gång på lint.** En oanvänd import (`START_CONFIG` i
`GameScene.ts`) blev kvar när taket togs bort. Den sista lintkontrollen
före commit visade bara utskriftens sista rad, som var tom, och lästes
som godkänd. Importen är borttagen, och kontrollerna läses nu på sin
slutstatus.

**Ett eget misstag under arbetet.** En rättning av testhjälpen
`buildHouse` togs aldrig emot, eftersom skriptet som gjorde ändringen
avbröts och körningen låg i bakgrunden. Två tester föll därför en gång
till av samma orsak innan det upptäcktes. Hjälpen väntade på att "ett
Ide" skulle bli klart och fick datorspelarens; den väntar nu på
spelarens eget.

### Byggnaderna ritas i spelet (2026-11-14)

Efter att tigrarna var klara föreslog Claude tre möjliga nästa steg och
rekommenderade byggnaderna i spelet. Användaren svarade "Gör så", vilket
också lästes som klartecken att merga tigrarnas pull request (12).

**Skärmdumpar:** `docs/screenshots/byggnader-klara.png` (Storide,
Krigshall och Visthus färdiga, med Samlare bakom byggnaderna),
`byggnader-klara-narbild.png` (utsnitt av den) och `byggnader-bygge.png`
(Krigshall i första byggstadiet, Visthus i det andra).

**Vad som gjordes**

- **Alla tre byggnaderna ritas från sina atlaser**, för båda sidorna, i
  spelarens lagfärg. Blocken med bokstäver används inte längre.
- **Byggstadier:** under halva bygget visas grund och stomme, från halva
  bygget väggarna med öppet tak, sedan den färdiga byggnaden.
- **Skugga** som egen bild på marken.
- **Klick** träffar byggnaden upp till ungefär takets mitt, och
  träffytan räknas nu exakt.
- **Livstapeln** sitter över taket.
- **Enheter bakom en byggnad** ritas svagt (50 %) ovanpå den, så att de
  inte försvinner. Se "Beslut under arbetet".

**Beslut under arbetet**

- **Enheter bakom byggnader.** De nya byggnaderna är tre till fyra gånger
  så höga som blocken och dolde Samlare som gick bakom Storiden. Första
  försöket var att göra byggnaden genomskinlig; det såg urblekt ut,
  eftersom Samlare är bakom Storiden nästan hela tiden. Lösningen blev
  den vanliga i strategispel: byggnaden är solid och enheten ritas svagt
  ovanpå. Detta bad användaren inte om uttryckligen. Det går att ta bort
  genom att sätta `UNIT_BEHIND_BUILDING_ALPHA` till 0 eller ta bort
  kontrollen i `EntityView`.

**Saknas eller avviker**

- **Byggplaceringen visar bara fotavtrycket**, inte byggnadens bild.
- **En byggnad som faller försvinner direkt**, som förut. Det finns ingen
  ruin och ingen rasanimation.
- **Storiden och Krigshallen liknar varandra** på håll (hall med torn).
- **Ingen omfaktorering:** `BuildingLibrary` upprepar cirka 30 rader ur
  `CharacterLibrary` (inläsning och färgning av en atlas). De kan slås
  ihop om användaren vill.
- **Laddning:** 0,5 MB till för byggnadernas atlaser (3,9 MB för allt).
- **Träd, bärsnår, klippor och grottor** är fortfarande platshållare och
  ser nu enklare ut än resten.

**Testresultat**

- Vitest: 498 av 498 (8 nya: byggstadier och vad en byggnad täcker)
- Playwright: 108 av 108 (4 nya), även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.
- Prestanda: samma bildfrekvens med och utan byggnadsbilderna, mätt sida
  vid sida mot `main` på samma maskin (12–14 bilder/s i huvudlös Chromium
  utan grafikkort; maskinen var långsammare än vid tidigare mätningar).

**En bugg rättad i fps-räknaren.** Räknaren från `?debug=1` började räkna
från tid noll i stället för från spelets första bild. Den första
avläsningen tog därför med hela laddningen och kunde visa 0 bilder/s.
Den börjar nu räkna när spelet har laddat. Felet syntes som ett fallande
test i den nedbromsade körningen; testet väntar nu också på en avläsning
över 0, eftersom en enstaka bild kan ta sekunder på en nedbromsad maskin.

### Figurgrafik: tigrarna och en tigerkrigare (2026-11-14)

Punkt 3 i uppdraget "bygg resten av figurerna": en raskonfig för tigrar
(smal, snabb, lätt rustning, randig päls) och en tigerkrigare som skiljer
sig tydligt från björnen i siluett. Användaren bad först att
pull request 11 skulle mergas ("Medge och gå vidare", läst som "Merga");
den är mergad, och detta arbete ligger i en ny pull request.

**Översiktsbild:** `assets/previews/overview.png` visar nu tre figurer
och tre byggnader i verklig skala. Tigerns egna bilder ligger i
`assets/previews/tiger_raider/`.

**Vad som gjordes**

- **Raskonfig** `races/tiger.toml`: smalare axlar och bröst, 45 % längre
  ben, mindre huvud med spetsiga öron och kindpäls, ingen puckel. Tigern
  är 10 % högre än björnen i samma storleksklass (39 px mot 35).
- **Randig päls och lång svans** som nya delar (`lib/coat.py`): ränder
  runt armar, ben, bål och över huvudet, och en lång ringlad svans.
- **Tigerkrigaren** `units/raider.toml`: lätt rustning (läderremmar med
  bröstbricka, lindor, ett axelskydd), pannband, skärp och höftskynke i
  lagfärg, en glav och en liten sköld med tigersigillet.
- **Samma skelett och animationer** som björnkrigaren, utan ändringar i
  dem. Spritearket byggdes utan fel: ingen bild klipps, fötterna glider
  inte, och takten blir 2,35 varv per sekund vid 2,8 rutor per sekund.

**Saknas eller avviker**

- **Tigrarna finns inte i spelet.** Det finns ingen tigerenhet, ingen
  rasväljare och inga tigerbyggnader. Uppdraget gällde att förbereda
  rasen i pipelinen.
- **Farten 2,8 rutor per sekund är ett antagande.** Den står i enhetens
  konfig för att gången ska kunna anpassas, men ingen enhet i spelet har
  den farten.
- **Ränderna är hela ringar** runt lemmar och bål. De bryts inte upp som
  på en riktig tiger, och magen är inte ljus.
- **Glavens egg vetter åt sidan i hugget.** Anfallsanimationen är gjord
  för ett svärd och vrider bladet efter det.
- **Gemensam kod ändrad:** `lib/figure.py` fick en rad som bygger
  pälsteckningen (ingen verkan för raser utan `[markings]` eller
  `[tail]`). `lib/armor.py` och `lib/weapons.py` fick bara nya delar.
  Hela `npm run build:characters` kördes efteråt: björnarnas figurer
  och byggnader blev identiska med de incheckade.
- **Enhetens namn är `raider`**, inte `warrior`: enhetskonfigerna är
  gemensamma för raserna, och `warrior` är björnarnas tunga utrustning.
  Figuren heter därför `tiger_raider`.

**Testresultat**

- Vitest: 490 av 490 (1 nytt: tigerns storlek, animationer och takt)
- Lint och typkontroll utan anmärkning
- Webbläsartesterna är inte körda om: ingen spelkod är ändrad

### Figurgrafik: björnarnas byggnader (2026-11-14)

Punkt 2 i uppdraget "bygg resten av figurerna": byggnader för björnrasen
i samma stil, med byggnadsstadier om spelet stöder det. Användaren
bekräftade först tolkningen av stegfrekvensen ("Det är korrekt").

**Översiktsbild:** `assets/previews/overview.png` visar de tre
byggnaderna och de två figurerna i verklig skala. Per byggnad:
`assets/previews/bear_main/`, `bear_barracks/` och `bear_storage/`
(`stages.png` och `teams.png`).

**Vad som gjordes**

| Byggnad | I spelet | Fotavtryck | Krav på takhöjd | Takhöjd |
|---|---|---|---|---|
| Huvudbyggnad (`main`) | Storide | 3×3 rutor | 115 px | 137 px |
| Kasern (`barracks`) | Krigshall | 3×3 rutor | 90 px | 112 px |
| Förråd (`storage`) | Visthus | 2×2 rutor | 64 px | 79 px |

- **Byggsats.** Byggnader sätts ihop av delar (grund, timmerväggar,
  sadeltak, torn, port, baner, palissad, tunnor med mera) enligt en
  konfigfil per byggnad, i rutor. Rasens färger ligger i en gemensam
  stilfil.
- **Stadier.** Tre bilder per byggnad: grund och stomme, väggar med öppet
  tak, och färdig. Dessutom den färdiga byggnadens skugga som egen bild.
- **Storleksstandarden kontrolleras i bygget:** taket måste nå klassens
  lägsta höjd och inget får sticka ut utanför fotavtrycket.
- **Lagfärg** via samma mask som figurerna: nock, baner, vimplar och
  sköldar. Rasens sigill sitter över porten och på baneren.
- **Atlaser** i `assets/buildings/`, 0,1–0,2 MB per byggnad.

**Byggnadsstadier och vad spelet stöder**

- Spelet har två lägen: under uppförande (med en byggandel från 0 till 1)
  och färdig. Två bilder finns för uppförandet, tänkta för under respektive
  över halva bygget.
- **Förstörd finns inte.** En byggnad som faller tas bort ur spelet i
  samma steg, så det finns ingen ruin att visa. Ingen ruinbild är gjord.
- Storiden kan inte byggas i spelet, men har stadierna ändå, så att alla
  byggnader är gjorda på samma sätt.

**Saknas eller avviker**

- **Byggnaderna ritas inte i spelet.** Uppdraget gällde att bygga dem i
  pipelinen och visa översiktsbilden. Att rita dem i spelet rör djup,
  klick, livstapel, byggplacering och dimma, och är ett eget steg.
- **Gemensam kod ändrad:** `build.py` fick flaggan `--building`, bygger
  byggnaderna i `--all` och ritar dem i översiktsbilden. Det behövdes
  eftersom en byggnad inte är en figur med skelett. Ny kod ligger i egna
  filer (`buildings.py`, `lib/structures.py`). Figurernas atlaser är
  oförändrade.
- **Storiden och Krigshallen liknar varandra i grundformen** (hall med
  torn). De skiljer sig i höjd, tornets plats, palissadgården och porten.
- **Träd, bärsnår, klippor och grottor** är fortfarande platshållare.

**Testresultat**

- Vitest: 489 av 489 (11 nya: byggnadernas atlaser stämmer med spelets
  fotavtryck, storleksstandarden och varandra)
- Lint och typkontroll utan anmärkning
- `npm run build:characters` kört i sin helhet: alla figurers och
  byggnaders atlaser blir identiska med de incheckade
- Webbläsartesterna är inte körda om: ingen spelkod är ändrad

### Samlaren och grunden: sex förbättringar (2026-11-13)

Användaren bad om sex ändringar i den gemensamma pipelinen och spelkoden,
så att framtida figurer får samma lösning. Arbetet ligger i samma pull
request som figurerna.

**Skärmdumpar:** `docs/screenshots/arbetsplatser.png` (fyra Samlare runt
ett träd, fyra runt ett bärsnår, två som hamrar på ett Visthus),
`korg-tom-full.png` (Samlare på väg hem med full korg och ut med tom),
`arbetsplatser-narbild.png` och `korg-tom-full-narbild.png` (utsnitt av
de två, förstorade två gånger), `laddning.png` (laddningsstapeln) och
`stress-120.png` (`?stress=120` på en skärm i telefonstorlek). Korgens
utseende i stor bild: `assets/previews/bear_worker/layers.png`.

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Stegfrekvens: högst ca 3 steg per sekund, genom längre steg; regel i pipelinen från fart och benlängd | Klar | Takten hålls inom 1,8–3,0 varv per sekund (`[gait]` i `game.toml`, `walk.ground_share`). Samlaren gick 3,79 och går nu 3,00 med 26 % längre steg. Ramkrigaren (2,79) är oförändrad. Se "Tolkning" nedan |
| 2. Korgen syns fylld vid last; ta bort fyrkanten | Klar | Ett lager per resurs i spritearket (`load_wood`, `load_food`), ritat ovanpå figuren. Fyrkanten är borta för figurer |
| 3. Yxhugg för trä, plock för bärsnår, hammarslag för byggen, kopplat till uppgiften | Klar | `chop`, `pick` och `hammer`. Tabellen `GATHER_ACTIVITY` i spelkoden kopplar resurs till animation |
| 4. Upp till 4 fasta arbetsplatser per källa; ledig plats väljs, ingen överlappar; fulla källor skickar vidare till närmaste liknande | Klar | I simuleringen (`GatherTask.place`, `workPlaces`). Se "Avviker" om vad som händer när ingen plats finns |
| 5. Laddningsstapel med procent innan startskärmen | Klar | Dessutom texten "Laddar …" i sidan medan spelets kod hämtas |
| 6. `?debug=1` ger fps-räknare; `?stress=120` startar med 120 Samlare | Klar | Båda fungerar utan `?test=1`. Stress slår på räknaren och sätter Samlarna i arbete |
| Tester gröna, inga konsolfel | Klar | Se "Testresultat" |
| Skärmdumpar: tom och full korg, flera Samlare runt samma träd, laddningsstapeln | Klar | Tagna och granskade |
| Uppdatera progress.md | Klar | |

**Tolkning: "3 steg per sekund".** I förra rapporten stod att Samlaren
gick 3,8 *varv* per sekund mot Ramkrigarens 2,8, där ett varv är ett steg
med vardera foten. Gränsen är satt till 3,0 i samma mått, eftersom
Ramkrigarens gång på 2,8 var godkänd. Räknat som enskilda fotnedsättningar
är det 6 per sekund. Om användaren menade 3 fotnedsättningar ändras ett
tal (`loops_per_second` till `[0.9, 1.5]`) och figurerna byggs om, men då
svävar båda figurerna i långa språng mellan stegen.

**Saknas eller avviker**

- **Samlare utan ledig plats står kvar.** Finns ingen källa av rätt slag
  med ledig plats inom 8 rutor får enheten ingen uppgift. Den väntar inte
  på en plats och söker inte längre bort. Syns tydligt med `?stress=120`.
- **Arbetsplatserna ändrar spelet.** Högst fyra Samlare per källa, och en
  Samlare som stod snett intill en källa måste nu gå en ruta till en
  plats. Balanstesterna (dator mot dator, sex frön) går igenom utan
  ändrade värden. Balansen mot en mänsklig spelare är inte speltestad.
- **Yxan försvinner när Samlaren plockar bär** och byts mot en hammare
  vid byggen. Den hängs inte i bältet.
- **Korgen är antingen tom eller full.** Den fylls inte gradvis: en enhet
  i lasten räcker för full korg.
- **Farten finns på två ställen**: `src/data/units.ts` och enhetens
  konfig i pipelinen. Ett enhetstest jämför dem.
- **Laddningsstapeln visar andelen filer, inte byte.** Med sex filer
  hoppar den i steg om cirka 17 %.
- **"Laddar …" i `index.html`** ligger utanför `strings.ts`, eftersom
  texten måste finnas innan koden har laddats.
- **Atlasen växte.** Samlarens atlas är 1,6 MB (1032 bilder med lagren),
  mot 1,0 MB. Båda figurerna är 3,4 MB att ladda.
- **Gemensam kod ändrad:** `animations/walk.py` (steglängd efter fart),
  `animations/gather.py` heter nu `chop.py`, `lib/weapons.py` (namngrupp
  och hammare), `lib/figure.py` (extra verktyg), `lib/export.py`
  (lagerpass), `build.py` (verktyg per animation, lager, stegfrekvens).
  Björnkrigarens bilder är oförändrade bit för bit; bara metadatan fick
  fart och takt.

**Testresultat**

- Vitest: 478 av 478 (19 nya: arbetsplatser, stresstart, stegfrekvens och
  lager i atlasen, laddningsstapelns mått, de nya arbetsanimationerna)
- Playwright: 104 av 104 (6 nya), även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.
- Björnkrigarens atlasbilder är identiska med förra bygget (kontrollsummor).
- Prestanda, huvudlös Chromium utan grafikkort: 32–37 bilder/s med
  `?stress=120` på en skärm om 844×390 punkter. Inte mätt på telefon; det
  är det räknaren är till för.

**Ett äldre test rättat.** Fas 8-testet "`?fog=0` har ingen verkan utanför
testläge" väntade fasta 400 ms och tryckte sedan på "Starta". Med
nedbromsad webbläsare hinner laddningen inte bli klar på den tiden, och
laddningsskärmen tar inte emot tryck. Spelet gjorde rätt; testet antog en
klocktid. Det trycker nu tills bilden visar kartan, och räknar på en
nedskalad bild.

### Figurgrafik: björnarbetaren, Samlarens figur (2026-11-13)

Användaren godkände skalan och avstånden ("Det ser rätt ut, kör vidare").
Nästa figur blev Samlaren, den enda enheten som fortfarande var en
platshållare. Arbetet ligger i samma pull request som björnkrigaren.

Efter att figuren var byggd kom användarens uppdrag för resten av
figurerna, i tre punkter med stopp efter varje:

| Punkt | Status |
|---|---|
| 1. Björnarbetare (ingen tung rustning, verktyg i stället för vapen) | Klar, väntar på användarens granskning av översiktsbilden |
| 2. Byggnader för björnrasen: huvudbyggnad, förråd, kasern, med byggnadsstadier om spelet stöder det | Inte påbörjad |
| 3. Raskonfig för tigrar och en tigerkrigare med tydligt annan siluett | Inte påbörjad |

Uppdraget säger: lägg bara till nya konfigfiler och delar, och ändra inte
i den gemensamma koden om det inte är absolut nödvändigt. Det som ändrades
i gemensam kod för punkt 1:

- **`animations/gather.py`:** redskapets flatsida följer nu svingens plan.
  Utan det pekade yxans egg uppåt när hugget träffade, eftersom
  animationen bara angav vart skaftet pekar. Ändringen påverkar ingen
  befintlig atlas: krigaren använder inte `gather`.
- **`lib/armor.py`:** bara nya delar (tunika, lindor, axelskydd av läder,
  förkläde, korg). Krigarens delar är orörda, och hans atlas blir
  identisk vid ombygge.
- **`build.py` och `game.toml`:** ny flagga `--overview` för
  översiktsbilden som uppdraget ber om. Inget befintligt ändrat.
- **Spelkoden** (`src/render/`): behövdes för att rita Samlaren och visa
  arbetet. Se listan nedan.

**Översiktsbild:** `assets/previews/overview.png` visar alla figurer
bredvid varandra i verklig skala, i båda lagfärgerna.

**Skärmdumpar:** `docs/screenshots/figurer-samlare-arbetar.png` (hugger
ved, plockar bär och reser ett Visthus), `figurer-samlare-gar.png` (på
väg ut) och `figurer-samlare-skala.png` (tre Samlare bredvid tre
Ramkrigare). Förhandsbilder i `assets/previews/bear_worker/`.

**Vad som gjordes**

- **Figuren.** Tunika i lagfärg, läderförkläde, läderlindor, ett
  axelskydd av läder, en flätad korg på ryggen och en yxa i höger hand.
  Bart huvud. Nya delar i `lib/armor.py`; konfig i `units/worker.toml`.
  Storleksklass `worker`: 29 px hög mot krigarens 35.
- **Animationer.** `idle`, `walk`, `gather` och `defeat` ur det
  gemensamma biblioteket. `gather` ändrades så att yxans egg leder
  hugget. 232 bildrutor, atlas 1024×452 px, 1,0 MB (bas och mask).
- **I spelet.** Samlaren hugger när den samlar vid en källa och när den
  reser en byggnad, vänd mot källan eller bygget. Vid insamling är det
  ett hugg per enhet av resursen (1 per sekund), och redskapet träffar i
  samma steg som enheten läggs i lasten.
- **Figurer utan alla animationer.** Samlaren har ingen `attack`. En
  Samlare som beordras att slåss visar `gather` i takt med sin
  nedkylning (`animationFor`).
- **Last.** Den lilla fyrkanten som visar att enheten bär något ritas nu
  även för figurer, vid axeln.

**Saknas eller avviker**

- **Samlarens ben går fort.** Gången följer farten, och Samlaren är
  mindre men snabbare än Ramkrigaren: 3,8 varv per sekund mot 2,8.
  Fötterna glider inte, men stegen är snabba.
- **Korgen ser likadan ut tom och full.** Lasten visas bara av den lilla
  fyrkanten, som för platshållarna.
- **Samma hugg för allt arbete.** Yxan används även på bärsnår och på
  byggen. Ingen särskild animation för att plocka eller snickra.
- **Samlaren bär inget sigill.** Det sitter på sköld och mantel.
- **Ingen egen animation för att bära hem lasten.** Den springer som
  vanligt, med yxan i handen.
- **Samlare vid samma källa står nära varandra** och överlappar på
  skärmen. Arbetare får dela ruta enligt kollisionsreglerna.
- **1,0 MB mer att ladda innan startskärmen** (2,8 MB för båda
  figurerna), fortfarande utan laddningsindikator.
- **Byggnader, träd, bärsnår och klippor är fortfarande platshållare.**

**Testresultat**

- Vitest: 459 av 459 (15 nya: Samlarens aktiviteter, `progressFrame`,
  `animationFor`, och atlasens test gäller nu båda figurerna)
- Playwright: 98 av 98 (4 nya för Samlaren), även med webbläsaren
  nedbromsad 8 gånger
- Lint och typkontroll utan anmärkning. Inga konsolfel.
- Prestanda, huvudlös Chromium utan grafikkort, 1280×720: 17 bilder/s
  med 120 Samlare som står (20 utan extra enheter; 18 med 120
  Ramkrigare). Inte mätt på telefon.
- Ett andra bygge av båda atlaserna ger identiska filer (kontrollsummor).
  Björnkrigarens atlas är oförändrad av de nya delarna.

### Figurgrafik: grunden rättad – skala, kollision, gång och ett test (2026-11-13)

Användaren bad om fyra saker innan fler figurer byggs. Ändringarna ligger
i samma pull request som björnkrigaren.

**Skärmdumpar:** `docs/screenshots/figurer-grupp.png` (en grupp uppställd
på varannan ruta), `figurer-gar.png` (gruppen går), `figurer-slass.png`
(närstrid mellan två lag) och `figurer-besegrad.png`

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Storleksregel föreslagen och dokumenterad i `architecture.md` | Klar | Avsnittet "Storleksstandard": höjd per klass i rutbredder, bredd, raser och byggnader |
| 1. Regeln ligger i den gemensamma Blender-koden och följs automatiskt | Klar | `lib/scale.py`; en figur anger bara klass, och bygget stoppar om kroppen är för bred |
| 2. Kollisionsradie så att enheter håller avstånd i strid och i grupp | Klar | Se avvikelserna om enheter som går och om närstrid |
| 2. Fungerar när många trängs | Klar | Testat med 30 anfallare mot en byggnad och ett slag med 40 mot 40 |
| 3. Gångens takt synkad med enhetens verkliga fart, även för andra farter | Klar | Bildrutorna stegas efter tillryggalagd sträcka |
| 4. Det ändrade testet förklarat, och bekräftat att inget fel döljs | Klar | Se nedan |
| Björnkrigaren omrenderad enligt standarden | Klar | 35 pixlar hög mot 45 förut |
| Skärmdumpar: grupp som går och närstrid mellan två lag | Klar | |
| Skarp rendering som egen punkt i `implementation-plan.md` | Klar | Inte påbörjad |

**Storleksstandarden i korthet**

| Klass | Höjd | Pixlar |
|---|---|---|
| Arbetare | 0,46 rutbredder | 29 |
| Krigare | 0,55 | 35 |
| Liten byggnad (2×2) | minst 1,0 | 64 |
| Stor byggnad (3×3) | minst 1,4 | 90 |
| Huvudbyggnad | minst 1,8 | 115 |

**Det ändrade testet (punkt 4)**

Testet från fas 3 beordrade som spelare en av motståndarens enheter att gå
och kontrollerade sedan att enheten saknade väg. Det påståendet rymmer två
saker: att ordern inte hade någon verkan, och att ingenting annat hade gett
enheten en väg. Det andra var ett outtalat antagande, och det slutade
stämma i fas 9: datormotståndaren ger sina arbetare order redan i första
simuleringssteget. Testet gick ändå igenom i två faser, eftersom kontrollen
hann göras innan första steget kördes. När figurernas texturer började
laddas upp under första bildrutan hann steget köras, och testet föll.

Att inget fel i simuleringen döljs är kontrollerat på tre sätt:

- Vägen som testet såg slutade på ruta (56, 12), invid motståndarens bas,
  inte på (30, 30) dit spelaren försökte skicka enheten.
- Ett nytt enhetstest spelar två kopior av samma match mot
  datormotståndaren. I den ena försöker spelaren flytta motståndarens enhet
  en gång i sekunden. Efter 200 steg är de två matcherna identiska, värde
  för värde.
- Webbläsartestet är ersatt av två skarpare: med datormotståndaren igång är
  enheten inte på väg till den ruta spelaren angav, och utan
  datormotståndaren står den kvar på sin plats 20 steg senare.

Lösningen från förra omgången, att bara slå av datormotståndaren i testet,
var riktig men bevisade mindre än den här.

**Saknas eller avviker**
- **Krigaren blev mindre:** 35 pixlar hög mot 45. Första förslaget, 40
  pixlar, gav fortfarande en klump när en grupp stod tillsammans.
- **Enheter som går kan passera genom varandra under ett ögonblick.**
  Kollisionen är mjuk för att ingen ska fastna. Avståndet hålls när de
  står still och när de slåss. Två som går samma väg håller sig ungefär en
  halv ruta isär.
- **I närstrid står enheter en ruta från varandra**, inte glesare, och
  figurerna överlappar då något på skärmen. Glesare går inte utan att
  ändra hur närstrid fungerar.
- **En grupp som flyttas ställer sig på varannan ruta.** Det stod inte i
  uppdraget, men utan det stod gruppen för tätt för att läsas. Enheter
  som har gått var för sig, eller som blir stående efter en strid, står
  som förut.
- **Fler anfallare än det finns plats för väntar längre ut.** Förut
  ställde de sig på samma ruta. Runt en enhet ryms 8 anfallare, runt en
  3×3-byggnad 16.
- **Balansen ändrades**, eftersom strider går annorlunda. En justering i
  `src/data/ai.ts`: motståndarens sena vågor kommer var 120:e sekund i
  stället för var 150:e. Utan den tog en match dator mot dator upp till
  20,3 minuter. Balanstesterna är oförändrade. Se tabellen.
- **GDD:t är ändrat** på två ställen: förenklingen "enheter kolliderar
  inte" är struken, och gruppens uppställning är inskriven.
- **Löpcykeln är ny**: en fot i taget i marken och en svävfas emellan.
  Med björnkrigarens fart blir det 22 bildrutor per sekund.
- **Byggnaderna i spelet följer inte standarden än.** De är platshållare
  med 22–36 pixlar höga väggar. Måtten gäller när byggnaderna byggs.
- **Standarden är bara prövad på en figur.** Arbetarens och andra rasers
  mått är satta men inte byggda.
- **Sidoglidning runt den man möter provades och togs bort.** En enhet på
  väg till en punkt där någon stod hamnade i omlopp runt den.

**Balans efter ändringarna** (frön 1–6)

| | Före kollision | Efter |
|---|---|---|
| Dator mot dator, matchlängd | 14,2–19,1 min | 13,2–18,3 min |
| 6 Ramkrigare mot första vågen | Vinner, 5–6 kvar | Vinner, 5–6 kvar |
| Storidens liv efter första vågen | 1490–1500 | 1480–1500 |
| Spelare som inte gör något | Förlorar efter 5,3 min | Förlorar efter 5,3 min |

**Testresultat**
- Vitest: 444 av 444
- Playwright: 94 av 94, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i huvudlös webbläsare: inga

**Beslut och lärdomar**
- Skärmdumpen avgjorde storleken. Kollisionsradien var rätt i
  simuleringen, men figurerna var bredare än avståndet mellan två rutor på
  skärmen, så gruppen såg ändå ut som en klump.
- Kollisionstesterna hittade två fel i första versionen: anfallare som
  stannade på en upptagen ruta, och sysslolösa enheter som blev stående på
  varandra när målet försvann.
- Ett slagtest avgjordes aldrig. Orsaken var testet: de överlevande stod
  längre isär än de 6 rutor en Ramkrigare upptäcker fiender på.

### Figurgrafik: skelett, animationer, spritesheets och björnkrigaren i spelet (2026-11-13)

**PR:** https://github.com/boulwen90-afk/animalplanet/pull/11

**Skärmdumpar:** `docs/screenshots/figurer-gar.png` (två lag går mot
varandra), `figurer-slass.png` (fem dueller) och `figurer-besegrad.png`
(besegrade krigare på knä och på väg bort med vit flagga).
`assets/previews/bear_warrior/animations.png` visar varje animation som en
rad bildrutor

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| 1. Humanoid-skelett i `tools/blender/lib/`, samma struktur för alla raser | Klar | 17 ben; bara längderna skiljer mellan raser |
| 1. Animationer i kod: idle, gå, attack, samla, dö | Klar | "Dö" är `defeat`: figuren ger upp. `gather` finns i biblioteket men ingen figur använder den än |
| 1. Loopande animationer loopar sömlöst | Klar | Av konstruktion; granskat på animationsarket, inte som rörlig film |
| 1. Gemensamt animationsbibliotek | Klar | `tools/blender/animations/` |
| 2. Spritesheets i 8 riktningar, ortografisk kamera i spelets vinkel, transparent bakgrund, fast ljus | Klar | 248 bildrutor för björnkrigaren |
| 2. Samma pixelskala för alla figurer, pivot vid fötterna | Klar | 24 pixlar per Blender-enhet; `anchor` i atlasen |
| 2. Lagfärg via separat mask, teknik vald och motiverad | Klar | En färgad atlas per spelare görs när spelet startar; se `architecture.md` |
| 2. PNG + JSON-atlas i `assets/characters/` | Klar | |
| 3. Björnkrigaren ersätter platshållaren, med riktning och animationer efter tillstånd | Klar | Står, går, anfaller, besegras |
| 3. npm-skript som bygger om alla figurer | Klar | `npm run build:characters` |
| Bygget och alla tester går igenom | Klar | Se testresultat |
| Spelet startar i huvudlös webbläsare utan konsolfel | Klar | |
| Skärmdumpar av björnkrigare för två lag som går och slåss | Klar | |
| Prestanda kontrollerad med minst 100 enheter på skärmen | Klar | Mätt med 120; se tabellen |
| `progress.md` och `architecture.md` uppdaterade | Klar | |

**Prestanda** (1280×720, huvudlös Chromium med programvarurendering, alltså
utan grafikkort; 3 sekunders mätning per rad)

| Scen | Enheter i bild | Bilder/s | Tid per bild |
|---|---|---|---|
| Inga extra enheter | 0 | 17–18 | 55–59 ms |
| 120 platshållare (Samlare) som står | 120 | 18–19 | 53–57 ms |
| 120 figurer som står | 120 | 15 | 68 ms |
| 120 figurer som går | 120 | 14 | 72–73 ms |
| 120 figurer som slåss, 60 mot 60 | 120 | 14 | 70–73 ms |
| Samma strid, kameran riktad mot ett tomt hörn | 0 | 24 | 41 ms |

- 120 figurer kostar 10–15 ms per bild här, mot cirka 2 ms för 120
  platshållare. Skillnaden är ritade pixlar: en figur är runt 50 pixlar
  hög, en platshållare 20.
- Spelets egen kod är inte flaskhalsen: samma strid går i 24 bilder/s när
  den inte ritas.
- **Inget av detta är mätt på en dator med grafikkort eller på en
  telefon.** Programvarurendering är långsam redan för kartan ensam
  (17–18 bilder/s). Siffrorna visar vad figurerna kostar i förhållande
  till resten, inte hur spelet går på riktig hårdvara.
- Från sidladdning till att spelet är igång tar 0,6–0,7 s här, med
  laddning och färgning av atlasen inräknat. Det är mätt mot en lokal
  server, så nedladdningstid över nätet ingår inte.

**Saknas eller avviker**
- **"Dö" är "besegrad".** Ingen dör i spelet (GDD avsnitt 15). Krigaren
  vacklar, går ned på knä och ger sig sedan av med vit flagga.
- **Bilden av en besegrad enhet dröjer.** Den knäböjer 0,7 s där den föll
  och springer sedan i kapp sin verkliga plats på 0,6 s. Simuleringen är
  oförändrad: enheten börjar gå direkt.
- **Spelet ritar fortfarande i skärmens grova pixlar.** Förra gången sa
  jag att jag skulle ändra det i det här steget. Det är inte gjort: det
  rör runt 85 ställen i inmatning och gränssnitt och behöver egna tester.
  Figurerna är därför inte skarpare på en telefon än resten av spelet.
- **Spelets atlas är i enkel upplösning**, inte dubbel som
  förhandsbilderna. Dubbel upplösning gav 8,3 MB att ladda och syns inte
  förrän punkten ovan är löst. Det är en inställning (`atlas_scale`).
- **Ingen inbakad skugga.** Spelet ritar en mjuk oval skugga under varje
  figur, inte den formade skuggan från förhandsbilderna. Med inbakad
  skugga blev atlasen nästan dubbelt så stor.
- **2,6 MB mer att ladda innan startskärmen visas**, utan
  laddningsindikator.
- **Figurer överlappar varandra i närstrid.** En figur är bredare än en
  ruta, och enheter som slåss står på rutor intill varandra.
- **Fötterna glider något när figuren går.** Enheten rör sig snabbare än
  stegen räcker till.
- **Första hugget har ingen uppladdning.** Simuleringen delar ut skadan i
  samma steg som hugget beslutas, så animationen börjar där hugget träffar.
- **Samlaren och byggnaderna är fortfarande platshållare**, och ser små ut
  bredvid krigaren.
- **`gather` är inte provad på en arbetarfigur.** Den syns bara på
  animationsarket, spelad av krigaren.
- **Vapnet följer alltid höger hand och skölden vänster underarm.**
- **Alla åtta riktningar renderas**; ingen är en spegelbild av en annan.
- **Klickytan för en Ramkrigare är nu hela kroppen**, inte en cirkel vid
  fötterna.
- **Ett fas 3-test körs nu med `&ai=0`.** Det förutsatte att inget
  simuleringssteg hinner köras mellan spelstart och kontrollen. Det
  stämde bara så länge första bildrutan var snabb.
- **CI bygger inte figurerna.** De färdiga filerna är incheckade, och den
  som ändrar en konfigfil måste köra `npm run build:characters` (kräver
  Python 3.13).
- **Två nya funktioner i testgränssnittet:** `getUnitSprite` och
  `getFrameCount`.

**Testresultat**
- Vitest: 418 av 418
- Playwright: 93 av 93, även med webbläsaren nedbromsad 8 gånger
- Lint och typkontroll: utan anmärkning
- Konsolfel i huvudlös webbläsare: inga

**Beslut och lärdomar**
- Första atlasen blev 4096×2063 pixlar och 11 MB. Mätning visade att den
  inbakade skuggan stod för 43 % av ytan. Brusreducering provades för att
  få ned filstorleken men gjorde ingen skillnad.
- Ett test för knäfallet missade det, eftersom testet upptäckte
  kapitulationen för långsamt. Det stegar nu fram och kontrollerar i ett
  svep.
- Svärdet klipptes av bildrutans kant i hugget. Bygget stoppar nu med ett
  felmeddelande när det händer.

### Figurgrafik, omarbetning: tuffare figur, mask och sigill (2026-11-13)

Användaren bad efter första visningen om lagfärg via mask, en tuffare och
mindre pixlig figur, och en logga per ras i stil med vapensköldar, synlig
på mantel och sköld.

**Förhandsbilder:** `assets/previews/bear_warrior/` och
`assets/previews/emblems/`

**Avstämning mot önskemålen**

| Önskemål | Status | Kommentar |
|---|---|---|
| Lagfärg via mask | Klar i pipelinen | Varje bild ger en bas och en mask; `mask_demo.png` visar fyra färger ur en rendering. Spelet använder den inte än |
| Tuffare figur | Klar | Bredare axlar och bröst, mindre huvud, längre nos, huggtänder, sänkt blick under tunga ögonbryn, taggar på axlar och knän, bukskenor och höftplåtar, pälskrage, hjälmkam, bredsvärd, trasig mantelfåll, bredbent ställning med höjt svärd |
| Mindre pixlig | Klar | Bilderna renderas i dubbel upplösning med mjuk kontur och kroppen skuggas mjukt. Figuren är också något större i spelet (cirka 50 pixlar mot 48) |
| Logga per ras | Klar | Sigill för björn, tiger, apa och varg. Egna motiv: djurhuvuden i silhuett |
| Loggan synlig på mantel och sköld | Klar för björnen | Sigillet ersätter sköldbucklan och ligger mitt på manteln |

**Saknas eller avviker**
- **Spelet ritar på en yta i skärmens grova pixlar.** På en telefon
  förstoras hela spelbilden av webbläsaren. För att de dubbelt så skarpa
  bilderna ska synas måste spelet rita i skärmens verkliga upplösning.
  Det är en ändring i spelkoden och hör till steget då figurerna kopplas in.
- **Första omgångens `ingame_4x.png` var en fyra gånger uppförstorad bild**
  utan utjämning, gjord för att visa varje pixel. Den såg därför
  pixligare ut än spelet skulle ha gjort. Den är ersatt av `ingame_2x.png`,
  som är renderad i den upplösningen.
- **Masken ger inte exakt samma färg som en direkt rendering.** Skillnaden
  är i snitt 2–3 % per pixel och syns inte för ögat.
- **Det ljusa sigillet syns sämre mot gul lagfärg** än mot blå, röd och
  grön.
- **Sköldbucklan är borta** när skölden bär sigillet. Klomärkena från
  första försöket finns kvar som alternativ (`emblem = "claws"`).
- **Tiger, apa och varg finns bara som sigill.** Raserna själva är inte
  byggda, och sigillen är inte provade på en figur.
- **Tre renderingar per bild** (figur, mask, skugga) gör bygget
  långsammare: cirka två minuter för förhandsbilderna, mot 20 sekunder.
- **Figuren har fortfarande inget skelett**, och `assets/characters/` är
  tom tills stilen är godkänd.
- **Ändringen i `game.toml` av ljuset** (svagare himmel, bakljus, bara
  huvudljuset kastar skugga) gäller alla framtida figurer.

**Testresultat**
- Bygget kör utan fel, och två körningar ger identiska kontrollsummor
- `--check-mask`: blå 5,4 och röd 7,4 av 255 i medelavvikelse över
  lagfärgsdelarnas pixlar
- Lint: utan anmärkning. Spelets kod och tester är inte berörda

**Beslut och lärdomar**
- Handen stack igenom skölden och hjälmen dolde ögonen i första
  renderingen av den nya figuren. Båda syntes bara på bilderna.
- Skuggpasset gav först en svag ruta runt varje figur. Två orsaker: marken
  är lite mörkare överallt under öppen himmel, och bakljuset kastade en
  egen lång skugga som klipptes av bildrutans kant.
- Att mäta masken mot en direkt rendering visade att vit grundfärg ger för
  ljusa färger. Utan mätningen hade det inte märkts.

### Figurgrafik, steg 0–2: pipeline och en björnkrigare (2026-11-13)

**Förhandsbilder:** `assets/previews/bear_warrior/` (`overview.png` visar
allt på ett ark)

**Avstämning mot uppdraget**

| Punkt | Status | Kommentar |
|---|---|---|
| Steg 0: kontrollera renderingsteknik | Klar | Phaser 3.90 i 2D-isometri, inte Three.js. Slutprodukten blir spritesheets |
| Steg 0: installera Blender utan fönster | Klar | `pip install bpy` gav Blender 5.3.0 för Python 3.13 |
| Steg 1: `tools/blender/lib/`, `races/`, `units/`, `build.py` | Klar | |
| Steg 1: `assets/characters/` och `assets/previews/` | Klar | `assets/characters/` är tom tills stilen är godkänd |
| Steg 1: pipelinen dokumenterad i `architecture.md` | Klar | Avsnittet "Figurpipeline" |
| Steg 2: björnkrigare med kraftig kropp, ringbrynja och plåt, rundsköld, svärd | Klar | Statisk pose, inget skelett |
| Steg 2: bilder framifrån, från sidan och i spelets kameravinkel | Klar | Även bakifrån |
| Steg 2: en bild i verklig storlek | Klar | `ingame_1x.png`, på spelets mark |
| Steg 2: två lagfärgsvarianter | Klar | Blå och röd, samma färger som i spelet |
| Stilregel: gemensam ledstruktur för alla raser | Klar | Ledernas namn och lägen finns; skelettet byggs senare |
| Stilregel: rustning, sköld och vapen är separata och utbytbara | Klar | Provat med yxa, utan mantel och med hjälm utan nässkydd |
| Stilregel: separat lagfärgsmaterial | Klar | Mantel, vapenrock och sköldens fält |
| Stilregel: parametriskt och deterministiskt | Klar | Två byggen ger identiska filer |
| Ingen ändring i spelkoden | Klar | Bara `.gitignore`, `.prettierignore` och `eslint.config.js` har fått undantag för den virtuella miljön och `assets/` |

**Saknas eller avviker**
- **Cycles används i stället för EEVEE.** EEVEE kräver grafikkort, och
  molnmiljön saknar `libEGL.so.1`. Cycles är Blenders egen renderare och
  kör på processorn; ett bygge med alla bilder tar cirka 20 sekunder.
- **Ringbrynjan är en slät mörkgrå yta**, utan ringmönster. Ett mönster
  skulle inte synas i spelstorlek.
- **Figuren har inget skelett**, enligt uppdraget. Posen är byggd direkt
  från ledernas lägen.
- **`assets/characters/` är tom.** Spritesheets byggs när stilen är
  godkänd.
- **Konturen läggs på efter renderingen**, med en bildoperation i
  `lib/export.py`, inte i Blender.
- **Lagfärgen byts genom att rendera om.** Hur spelet ska färga om (ett
  spritesheet per lag, eller en mask som färgas i spelet) är inte bestämt.
- **Figuren är cirka 48 pixlar hög i spelet**, större än platshållaren
  (22 pixlar). Byggnaderna är fortfarande platshållare och ser små ut
  bredvid.
- **Att samma konfig ger samma bild är bara kontrollerat på en maskin.**
  En annan Blender-version kan ge andra pixlar.
- **Bara björnen är byggd.** Att rustningen passar andra raser är inte
  provat.
- **Två bilder utöver uppdraget:** `back.png` och `overview.png`.

**Testresultat**
- Bygget kör utan fel, och två körningar ger identiska kontrollsummor
- Lint: utan anmärkning. Spelets tester är inte berörda

**Beslut och lärdomar**
- Första renderingen hade utfrätt vitt stål, en hjälm som dolde ögonen och
  en mantel som såg ut som en skiva. Det syntes först på bilderna.
- I verklig storlek försvann björnen i allt stål. Kortare brynjeärmar som
  visar päls, större öron och en skarpare rendering gjorde mest nytta.
- `bpy` måste importeras före Blenders egna moduler (`addon_utils`).

## MVP-avstämning mot GDD:t (fas 10, 2026-11-13)

Hela MVP:n jämförd med `game-design-document.md`, avsnitt för avsnitt.
"Uppfyllt" betyder att det finns i spelet och kontrollerades med tester i
den fas där det byggdes. Allt som saknas eller avviker står i listorna
efter tabellen.

| GDD-avsnitt | Status | Kommentar |
|---|---|---|
| 1. Översikt | Uppfyllt | Isometrisk RTS i webbläsaren. Världen och klanen syns inte i spelet, se avvikelse 9 |
| 2. Kärnloop | Uppfyllt | Samla, bygg ut, rusta, utforska och slåss, vinn |
| 2. Matchlängd 10–20 min | Delvis | Dator mot dator: 14–19 min. Mot människa inte mätt, se avvikelse 1 |
| 3. Vinst och förlust | Uppfyllt | Slutskärm, frusen simulering, "Spela igen", inga djur dör |
| 4. Mus och tangentbord | Uppfyllt | Alla tolv rader i tabellen, se avvikelse 3 och 4 |
| 4. Pekskärm | Uppfyllt | Alla fem rader i tabellen. Bara provat med emulerat finger |
| 4. HUD | Uppfyllt | Resursrad, markeringspanel, kommandopanel med kostnad och kö. Ingen minikarta |
| 5. Raser | Uppfyllt | Bara björnar; spelare blå, fiende röd |
| 6. Resurser | Uppfyllt | Alla siffror enligt tabellen, befolkningstak 30 |
| 7. Enheter och stridsregler | Uppfyllt | Alla siffror enligt tabellen, se avvikelse 2 |
| 8. Byggnader och byggregler | Uppfyllt | Alla siffror enligt tabellen, se avvikelse 5 |
| 9. Karta och krigsdimma | Uppfyllt | 64×64, frö, punktspeglad, grottor, tre dimlägen |
| 10. AI-motståndare | Uppfyllt | Alla fem punkter, se avvikelse 10 |
| 10. Förenklingar | Uppfyllt | Ingen kollision, ingen formation, terräng påverkar inte sikt eller fart |
| 11. Spelkänsla | Uppfyllt | Alla tretton rader, se avvikelse 3, 4, 6, 7 och 8 |
| 12. Visuell stil | Uppfyllt | Platshållargrafik enligt beskrivningen; text i `strings.ts` |
| 13. Ingår inte i MVP:n | Uppfyllt | Inget av det är byggt |
| 14. Beslut | Uppfyllt | Se avvikelse 11 om arbetsnamnet |
| 15. Kapitulation och grottor (MVP-delen) | Uppfyllt | Vit flagga, 2 grottor × 12 platser per sida, reservering, fulla grottor |

### Avviker från GDD:t

1. **Matchlängden mot en människa är inte mätt.** En spelare som inte
   försvarar sig förlorar efter drygt 5 minuter. Dator mot dator tar 14–19
   minuter.
2. **Sysslolösa Ramkrigare anfaller självmant bara enheter, inte
   byggnader.** GDD:t säger "fiender". Byggnader anfalls på order.
3. **Markeringen ändras när musknappen släpps**, inte samma bildruta som
   den trycks ned.
4. **Kameran stannar inte vid kartans kant.** Bildens mittpunkt hålls inom
   kartromben, så upp till halva bilden kan visa tomrum utanför kartan.
5. **Spökbilden är fotavtryckets kontur**, inte en bild av byggnaden.
6. **Skärmskakningen kan bli längre än 150 ms** vid låg bildfrekvens,
   eftersom den går på Phasers egen klocka.
7. **"Din bas anfalls!" visas bara när en byggnad träffas**, inte när
   enheter anfalls.
8. **Orderringen är grön även för insamling och bygghjälp.** GDD:t nämner
   bara grön för flytt och röd för attack.
9. **Världen syns inte i spelet.** Klomark, Granheden, Järnramarna och
   Hövding Halvard Stenrygg finns bara i GDD:t. Spelet visar namnen på
   enheter och byggnader.
10. **Motståndaren har ett tak på 20 soldater och ett tidsfönster per
    våg.** Inget av det står i GDD:t. Soldater i en våg går förbi arbetare
    och andra byggnader, och motståndarens arbetare flyr inte.
11. **Arbetsnamnet "AnimalPlanet" står på startskärmen och på den
    publicerade sidan.** GDD avsnitt 14 säger att namnet bör bytas innan
    spelet sprids offentligt. Sidan är publik men inte spridd.

### Finns i spelet men inte i GDD:t

- Startskärm, knapparna "Bas" och "Avbryt", byggplacering med finger och
  ringen under ett finger som hållits kvar (fas 10)
- En liten färgad fyrkant på enheter som bär något (fas 4)
- Fiendens enheter och byggnader går att markera för att se namn och liv
  (fas 3)
- Befolkningssiffran blinkar rött vid fullt tak, och enheter i kö räknas
  mot taket (fas 5)
- Byggen under uppförande ser 2 rutor (fas 8)
- Antalet djur står ovanför varje grotta (fas 7)
- Testparametrarna `?fog=0`, `?ai=0` och `?start=0`, samt `spawnUnit` i
  testgränssnittet. De fungerar bara med `?test=1`

### Brister som GDD:t inte reglerar

Inget av detta bryter mot GDD:t, men det märks när man spelar.

- Full kö ger ingen återkoppling, och träningsknappen ser likadan ut när
  man inte har råd
- Ett bygge går inte att avbryta eller riva
- Arbetare blir sysslolösa när ett bygge är klart, och sysslolösa arbetare
  syns inte på något särskilt sätt
- Hur mycket som finns kvar i en resurskälla visas inte
- En arbetare som byter resursslag tappar det den bär
- Arbetare som blir anfallna gör ingenting åt det
- Markeringen runt en vald byggnad syns dåligt, och enheter bakom en
  byggnad döljs av den
- Nya enheter står stilla där de dyker upp (ingen samlingspunkt)
- Ingen plats nära basen är garanterat fri för en Krigshall
- Utforskad mark visar kartan som den är nu, och enheter hittar vägen
  genom outforskad mark
- Utforskad mark har ett svagt mörkare rutnät, och träd i dimmans kant
  ritas delvis nedtonade
- "Spela igen" ger samma karta, eftersom fröet är detsamma
- Grottorna ligger på den egna halvan, så en enhet som besegras vid
  fiendens bas går över hela kartan med vit flagga
- Flera enheter kan dela ruta när det är trångt runt ett mål
- En orderring visas även när målet inte går att nå
- Med finger går det inte att lägga till enheter i en markering, och på en
  telefon i stående läge täcker panelerna ungefär en femtedel av skärmen

### Inte kontrollerat

- Att den publicerade sidan fungerar. Claudes session når inte github.io;
  bara att publiceringsjobben har gått igenom är kontrollerat
- Pekstyrning på en riktig telefon eller surfplatta
- Andra webbläsare än Chromium
- Hur balansen känns för en människa

## Kända problem

_Inga öppna._

### Lösta

- **Publiceringen till GitHub Pages avvisades (fas 1, löst 2026-11-12).**
  Deploy-jobbet på `main` stoppades inom två sekunder, innan någon maskin
  tilldelats och utan loggar. Repots första push gjorde sessionsbranchen
  till standardbranch, och miljön `github-pages` tillåter som standard bara
  den branch som var standard när Pages slogs på. Regeln följer inte med
  när standardbranchen byts. Lösning: `main` lades till under Settings →
  Environments → `github-pages` → Deployment branches and tags. Därefter
  gick publiceringen igenom.
