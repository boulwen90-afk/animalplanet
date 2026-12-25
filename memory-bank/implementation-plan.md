# AnimalPlanet – implementationsplan (MVP)

Status: **Godkänd 2026-11-12.**

Regler för alla faser:
- En fas i taget, på en egen branch, avslutad med en
  pull request mot `main`.
- En fas är klar när: koden bygger, lint och alla tester går igenom, spelet
  startar i headless-webbläsare utan konsolfel, fasens test nedan är
  uppfyllt, en skärmdump finns i `docs/screenshots/`, implementationen är
  avstämd punkt för punkt mot fasens lista, och `progress.md` och
  `architecture.md` är uppdaterade.
- Siffror (kostnader, HP, tider) hämtas från `src/data/`, se GDD.

Översikt:

| Fas | Innehåll |
|---|---|
| 1 | Projektuppsättning, deploy, tom isometrisk karta som går att scrolla |
| 2 | Simuleringskärna och genererad karta med terräng |
| 3 | Enheter, markering, förflyttning med A* |
| 4 | Resurser och insamling |
| 5 | Träna arbetare (produktionskö) |
| 6 | Bygga Visthus och Krigshall |
| 7 | Soldater, strid, vinst och förlust |
| 8 | Krigsdimma |
| 9 | AI-motståndare |
| 10 | Pekstyrning, balans och MVP-avstämning |

---

## Fas 1 – Projektuppsättning, deploy och scrollbar karta

**Mål:** ett tomt men publicerat spel. Varje senare fas kan speltestas via
GitHub Pages.

Innehåll:
1. Vite + TypeScript (strict) + Phaser 3, ESLint, Prettier, Vitest, Playwright.
2. Mappstruktur enligt `tech-stack.md` (bara de mappar fasen behöver).
3. `ci.yml` (lint, typkontroll, tester, bygge, Playwright) och `deploy.yml`
   (publicerar till GitHub Pages vid push till `main`).
4. Isometrisk matematik i `src/sim/map/` (ruta ↔ skärmkoordinat).
5. En 64×64 karta av enbart gräsrutor, ritad som romber med synliga kanter.
6. Kamera: piltangenter/WASD, kantpanorering, dra med mittenknapp, dra med
   ett finger. Kameran stannar vid kartans kant.
7. `?test=1` exponerar `window.__TEST__` med `ready` och `camera`.

**Test:**
- Vitest: ruta → skärm → ruta ger tillbaka samma ruta för alla hörn och
  mittpunkten; en skärmpunkt mitt i en romb ger rätt ruta.
- Playwright: sidan laddar utan konsolfel; `__TEST__.ready` blir sant; efter
  att högerpil hållits i 500 ms har kamerans x ökat; kameran går inte
  utanför kartan efter 10 s panorering åt ett håll.
- CI är grön på pull requesten. Efter merge visar Pages-adressen kartan.
- Skärmdump av kartan.

## Fas 2 – Simuleringskärna och terräng

**Mål:** en deterministisk simulering som äger kartan, och en karta med
skog, bärsnår, hinder och två startplatser.

Innehåll:
1. `GameState`, fast tidssteg (20 steg/s) och frösatt slumpgenerator.
2. `?seed=N` styr fröet; standardfrö i `src/data/map.ts`.
3. Kartgenerering: gräs, träd, bärsnår, klippa, vatten; punktspeglad; två
   startplatser i motsatta hörn med resurser inom 8 rutor.
4. Rendering av terrängen med platshållargrafik, djupsorterad.
5. `__TEST__.getState()` och `__TEST__.advance(n)`.

**Test:**
- Vitest: samma frö ger identisk karta, olika frön ger olika kartor; kartan
  är punktspeglad; det finns en gångbar väg mellan startplatserna; varje
  startplats har minst 4 bärsnår och 10 träd inom 8 rutor; slumpgeneratorn
  ger samma talföljd för samma frö.
- Playwright: `?seed=1` och `?seed=2` ger olika kartor i `getState()`, och
  `?seed=1` ger samma karta vid två laddningar.
- Skärmdump av kartan med terräng.

## Fas 3 – Enheter, markering och förflyttning

**Mål:** spelaren kan markera sina tre Samlare och flytta dem runt hinder.

Innehåll:
1. Entiteter i simuleringen; Storide och 3 Samlare per sida placeras vid start
   (Storiden är än så länge bara ett hinder med HP).
2. A* på rutnätet: 8 riktningar, inga genvägar över hörn på blockerade rutor;
   om målet är blockerat går enheten till närmaste nåbara ruta.
3. Kommandosystem med `move`. Flera enheter sprids på rutor runt målet.
4. Markering: klick, dragruta, Shift-klick, Esc. Markeringsellips och
   orderring enligt GDD avsnitt 11.
5. Mjuk rörelse genom interpolation mellan simuleringssteg.
6. Markeringspanel i HUD:en (namn och HP).
7. `__TEST__.command()` och `__TEST__.tileToScreen()`.

**Test:**
- Vitest: A* hittar kortaste vägen på öppen mark; går runt en mur; skär inte
  hörn; ger närmaste nåbara ruta för blockerat mål; ger tom väg när målet är
  helt avskuret. En enhet med `move`-order står på målrutan efter förväntat
  antal steg.
- Playwright: klick på en Samlare markerar den; dragruta över alla tre
  markerar tre; högerklick på en ruta får dem att stå intill den rutan efter
  att simuleringen stegats fram.
- Skärmdump med markerade enheter.

## Fas 4 – Resurser och insamling

**Mål:** arbetare samlar mat och trä, och lagret syns i HUD:en.

Innehåll:
1. Resurskällor med ändlig mängd; tömda källor försvinner och träd blir
   gångbar mark.
2. `gather`-kommando: gå till källa → samla (1 enhet/s, högst 10) → gå till
   närmaste avlämningsplats → lämna → upprepa. När källan tar slut väljs
   närmaste källa av samma typ inom 8 rutor, annars blir arbetaren sysslolös.
3. Spelarens lager (mat, trä) i simuleringen; startresurser enligt GDD.
4. HUD-överkant: mat, trä, befolkning.
5. Högerklick på resurs med Samlare markerade ger `gather`.

**Test:**
- Vitest: en Samlare intill en källa och Storiden levererar exakt 10 enheter
  efter beräknat antal steg; källan minskar lika mycket som lagret ökar; en
  tömd källa tas bort och arbetaren byter till nästa; utan källor i närheten
  blir arbetaren sysslolös.
- Playwright: efter gather-order och framstegad simulering visar HUD:en mer
  mat än vid start.
- Skärmdump med arbetare som samlar och HUD.

## Fas 5 – Träna arbetare

**Mål:** Storiden tränar Samlare för mat, med kö och befolkningstak.

Innehåll:
1. Produktionssystem: kö (högst 5), träningstid, kostnad dras vid köning och
   återbetalas vid avbrott.
2. Befolkningstak (30). Köning nekas vid fullt tak eller för lite resurser.
3. Ny enhet dyker upp på närmaste lediga ruta intill byggnaden.
4. Kommandopanel: byggnad kan markeras; träningsknapp med kostnad; kö med
   förloppsstapel; klick på köad enhet avbryter.
5. Återkoppling vid för lite resurser enligt GDD avsnitt 11.

**Test:**
- Vitest: träning drar 50 mat och ger en Samlare efter 12 s simulerad tid;
  avbrott återbetalar; den sjätte köningen nekas; köning nekas vid för lite
  mat och vid fullt befolkningstak, utan att resurser dras.
- Playwright: markera Storiden, klicka "Träna Samlare", stega fram; antalet
  egna Samlare är 4 och maten har minskat med 50.
- Skärmdump med kommandopanel och kö.

## Fas 6 – Bygga Visthus och Krigshall

**Mål:** arbetare kan uppföra byggnader, och Visthuset fungerar som
avlämningsplats.

Innehåll:
1. Byggmeny på markerad Samlare: Visthus, Krigshall, med kostnad.
2. Placering med spökbild (grön/röd) och giltighetskontroll enligt GDD.
3. `build`-kommando: kostnaden dras, byggplats skapas på 10 % HP, arbetaren
   går dit och bygger. Fler arbetare bygger snabbare. Högerklick på eget
   bygge låter fler hjälpa till.
4. Färdiga byggnader blockerar vägsökningen; Visthus är avlämningsplats.
5. Krigshallen kan markeras men tränar ännu inget (kommer i fas 7).

**Test:**
- Vitest: giltig/ogiltig placering (på träd, på byggnad, utanför kartan,
  delvis blockerad); kostnad dras vid placering och nekas vid för lite trä;
  en arbetare färdigställer ett Visthus på 20 s; två arbetare går fortare
  enligt formeln; ofärdigt Visthus tar inte emot resurser, färdigt gör det
  och väljs när det är närmast; A* går runt den nya byggnaden.
- Playwright: välj Samlare → Visthus → klicka på giltig ruta → stega fram;
  ett färdigt Visthus finns i `getState()` och trä har minskat med 80.
- Skärmdump med spökbild och färdig byggnad.

## Fas 7 – Soldater, strid, vinst och förlust

Omarbetad 2026-11-12 efter beslutet att inga djur dör (GDD avsnitt 15).

**Mål:** en komplett match går att vinna och förlora (mot en passiv fiende),
och besegrade enheter kapitulerar och flyr till sin sidas grottor.

Innehåll:
1. Krigshallen tränar Ramkrigare.
2. `attack`-kommando mot enheter och byggnader; förföljelse; skadeformel
   och anfallstakt enligt GDD.
3. Automatiskt anfall för stillastående Ramkrigare (inom 6 rutor).
4. Grottor: kartgenereringen placerar 2 grottor per sida med 12 platser var,
   speglade mellan sidorna och nåbara från startplatsen. En grotta blockerar
   sin ruta, kan inte anfallas, och ingenting får byggas på eller intill den.
5. Kapitulation: en enhet vars liv når 0 kapitulerar. Den kan inte längre
   anfallas eller ges order, räknas inte i befolkningen, och går till
   närmaste egna grotta med ledig plats, där den försvinner in. Platsen
   reserveras vid kapitulationen. Finns ingen ledig eller nåbar grotta
   försvinner enheten direkt.
6. Byggnader rasar när deras liv når 0 och frigör sina rutor.
7. Fiendesidan finns på kartan men är passiv (försvarar sig bara genom
   automatiskt anfall) tills AI:n kommer i fas 9.
8. Vinst/förlust när en Storide rasar; slutskärm med "Spela igen".
9. Livstaplar, träffblink, utfall, vit flagga, bortoning, skärmskakning och
   larmtext enligt GDD avsnitt 11.
10. Gränssnittet säger "Liv" i stället för "HP".

**Test:**
- Vitest, strid: skada = skada − rustning, minst 1; slag sker med rätt
  intervall; en Ramkrigare får en Samlare att kapitulera på förväntat antal
  steg; anfallare följer efter ett flyende mål; stillastående Ramkrigare
  anfaller fiende inom 6 rutor men inte utanför; en raserad byggnad frigör
  sina rutor; en raserad Storide sätter rätt vinnare och stoppar
  simuleringen.
- Vitest, kapitulation: en kapitulerad enhet tar ingen mer skada och väljs
  inte som mål; den går till närmaste egna grotta och tas bort vid
  ankomsten, och grottans antal ökar med 1; befolkningen minskar redan vid
  kapitulationen; den trettonde enheten går till den andra grottan; när
  alla 24 platser är tagna försvinner nästa enhet direkt; en enhet går
  aldrig till motståndarens grotta.
- Vitest, grottor: varje sida har 2 grottor; de är speglade; varje grotta
  går att nå från sidans startplats; byggplacering på eller intill en
  grotta nekas.
- Playwright: i testläge ges spelaren soldater via `__TEST__`, de beordras
  anfalla fiendens Storide, simuleringen stegas fram och skärmen "Seger"
  visas. Motsvarande test för "Nederlag". Ett test där en besegrad enhet
  hamnar i sin sidas grotta enligt `getState()`.
- Skärmdump av strid, av en kapitulerad enhet på väg till en grotta och av
  slutskärmen.

## Fas 8 – Krigsdimma

**Mål:** spelaren ser bara det egna enheter och byggnader ser.

Innehåll:
1. Synlighetsrutnät per spelare i simuleringen: outforskad, utforskad, synlig.
2. Uppdatering från alla egna enheters och byggnaders synfält.
3. Rendering: svart, nedtonad terräng respektive full sikt. Fiendens enheter
   och byggnader döljs utanför synliga rutor.
4. Byggplacering kräver utforskade rutor. Order mot ett mål som försvinner
   ur sikte avbryts enligt GDD.
5. `?fog=0` i testläge stänger av dimman (för äldre tester och felsökning).

**Test:**
- Vitest: en enhet med synfält 6 gör rätt rutor synliga; när den går vidare
  blir rutorna utforskade, inte outforskade; en fiende utanför synfältet
  finns inte i spelarens synliga entiteter; byggplacering på outforskad ruta
  nekas.
- Playwright: vid start är fiendens bas inte synlig för spelaren enligt
  `getState()`; efter att en enhet gått dit är den det.
- Skärmdump som visar alla tre dimlägen.

## Fas 9 – AI-motståndare

**Mål:** fienden bygger upp en ekonomi, tränar soldater och anfaller.

Innehåll:
1. AI i `src/sim/ai/` som bara agerar via samma kommandon som spelaren och
   betalar samma kostnader.
2. Beteende enligt GDD avsnitt 10: arbetare till 8, Krigshall, Visthus,
   kontinuerlig soldatträning, anfallsvågor, basförsvar.
3. Vågornas storlek och tidpunkter i `src/data/ai.ts`.
4. AI:n fattar beslut en gång per sekund, inte varje steg.

**Test:**
- Vitest (hela matcher utan webbläsare): efter 3 min simulerad tid har AI:n
  minst 6 Samlare och en Krigshall; första vågen skickas inom tidsfönstret i
  datafilen; AI:ns lager blir aldrig negativt; mot en spelare som inte gör
  något vinner AI:n inom 15 min simulerad tid; AI mot AI med samma frö ger
  samma vinnare och samma slutsteg två körningar i rad.
- Playwright: spelet startar med AI utan konsolfel och AI:n har fler Samlare
  efter 2 min framstegad tid.
- Skärmdump av en AI-våg som anfaller.

## Fas 10 – Pekstyrning, balans och MVP-avstämning

**Mål:** MVP:n är spelbar från start till slut på dator och pekskärm, och
allt i GDD:t är avstämt.

Innehåll:
1. Pekstyrning enligt GDD avsnitt 4: tryck för markering och order, håll +
   dra för dragruta, knappen "Avmarkera". HUD-knappar minst 44×44 px.
2. Startskärm med titel, kort kontrollbeskrivning och "Starta".
3. Tangenten H / knapp för att hoppa till egen bas.
4. Balanspass: enbart ändringar i `src/data/`, med målet att en match mot
   AI:n tar 10–20 min och att AI:ns första våg (4 krigare) slås tillbaka av
   6 Ramkrigare vid basen.
5. Avstämning av hela MVP:n mot GDD:t, punkt för punkt, med en lista över
   allt som saknas eller avviker.

**Test:**
- Playwright med pekskärmsemulering: tryck markerar, tryck på mark flyttar,
  håll + dra markerar flera, ett finger panorerar kameran.
- Playwright: fullt flöde startskärm → match → slutskärm → "Spela igen".
- Vitest: balansmålen ovan som tester (matchlängd AI mot AI inom
  intervallet; 6 Ramkrigare vid basen slår tillbaka första vågen).
- Avstämningslistan finns i `progress.md`.
- Skärmdumpar från dator- och mobilvy.

# Efter MVP:n

Punkter som är beslutade men inte påbörjade. De genomförs en i taget, när
användaren ber om det.

## Skarp rendering i skärmens verkliga upplösning

**Mål:** spelet är lika skarpt på en telefon som på en vanlig datorskärm.

**Bakgrund:** spelet ritar i dag på en yta med en bildpunkt per CSS-pixel.
På en telefon, där varje CSS-pixel är två till tre fysiska pixlar,
förstorar webbläsaren hela bilden, och allt blir suddigt. Figurerna kan
redan renderas i dubbel upplösning (`atlas_scale` i `tools/blender/game.toml`),
men det syns inte förrän spelet ritar i skärmens upplösning.

Innehåll:
1. Spelytan får lika många bildpunkter som skärmen har fysiska pixlar
   (`devicePixelRatio`, högst 3), och visas i samma storlek som nu.
2. Världens kamera zoomas med samma faktor, så att lika mycket av kartan
   syns som i dag. Gränssnittet ritas i samma storlek som i dag.
3. All inmatning räknas om: klick, dragrutor, pekgester, kantpanorering och
   träffytor i gränssnittet ska fungera i CSS-pixlar oavsett skärm.
4. Text och paneler ritas i skärmens upplösning.
5. Figurernas atlas byggs om med `atlas_scale = 2`. Väg samtidigt
   filstorleken (cirka 8 MB i stället för 2 MB) mot ett mindre format,
   färre bildrutor eller en laddningsindikator.
6. Testgränssnittet (`tileToScreen`, `camera`) fortsätter att ge
   CSS-pixlar, så att befintliga tester gäller oförändrade.

**Test:**
- Hela Playwright-sviten går igenom oförändrad med `deviceScaleFactor` 1,
  2 och 3.
- Ett nytt test jämför spelytans storlek i bildpunkter med fönstrets
  storlek gånger `devicePixelRatio`.
- Skärmdumpar i telefonstorlek före och efter, i fysisk upplösning.
- Prestanda mäts igen med 120 enheter, eftersom fler bildpunkter ritas.

## Efter MVP:n: björnrasen komplett (beslutat av användaren 2026-11-15)

Björnarna görs färdiga innan nästa ras påbörjas. Ett steg i taget, med
stopp och skärmdumpar efter varje. Alla värden i datafilerna; grafik via
figurpipelinen enligt skalstandarden. I varje steg: byggmenyn visar
kostnad och beskrivning, tester gröna, inga konsolfel, skärmdumpar, och
`progress.md` och GDD:t uppdaterade.

| Steg | Innehåll | Status |
|---|---|---|
| 1 | **Lagning.** Samlare lagar skadade egna byggnader för trä; rök under 50 % liv, eld under 25 %; datorspelaren lagar när basen är i fred | Klart 2026-11-15, se `progress.md` |
| 2 | **Vakttorn.** Skjuter på närmaste fiende inom räckvidd, ger sikt, synlig projektil med träffeffekt, kan lagas; datorspelaren bygger torn vid basen | Klart 2026-11-15, se `progress.md` |
| 3 | **Smedja.** Uppgraderingar som köps en gång och gäller alla enheter: vapen, rustning, snabbare samlande, två nivåer var; kö och förlopp på byggnaden; datorspelaren forskar | Klart 2026-11-15, se `progress.md` |
| 4 | **Skyttebana och distansenhet.** Ny byggnad och ny figur med egna animationer; svag i närstrid, stark på avstånd; sten-sax-påse mot Ramkrigaren och tornet. Blev **Kastbana** och **Ramkastare** | Klart 2026-11-16, se `progress.md` |
| 5 | **Palissad och port.** Dras ut i linje; egna enheter går genom porten; vägsökningen klarar murar som byggs och rivs under förflyttning; datorspelaren anfaller murar | Klart 2026-11-16, se `progress.md` |

### Balansen mot datorspelaren (beslutat av användaren 2026-11-16)

Uppskjuten till efter steg 5. Användarens beställning, efter mätningarna:

| Punkt | Innehåll | Status |
|---|---|---|
| 1 | **Ramkastaren:** 45 mat och 25 trä i stället för 50 och 40; 1,4 s mellan kasten i stället för 1,8 | Klart 2026-11-16 |
| 2 | **Datorspelaren ska inte mattas av.** Den var lagom i början, blev sedan lättare och lättare och slutade till slut anfalla | Klart 2026-11-16: grundorsaken (matekonomin) rättad, och den växer under matchen |
| 3 | **Tre svårighetsgrader:** Nybörjare, Medel och Proffs, där Medel är den dåvarande datorspelaren | Klart 2026-11-16; värdena godkända samma dag |
| 4 | Långa matcher ska **inte** kortas | Inget gjort, som beställt |

**Test:** enhetstester för nivåerna och för att vågorna växer mot en sida
som håller ut (`levels.test.ts`, `balance.test.ts`), webbläsartester för
valet på startskärmen (`difficulty.spec.ts`), och matcher utan webbläsare
där nivåerna möter varandra. Se `progress.md`.

## Multiplayer för två spelare via lockstep (godkänd av användaren 2026-11-17)

Användaren bad om en undersökning och en plan, och godkände planen med
"Ja på allt" på tre frågor: att merga undersökningen, att godkänna planen
och börja med fas M0, och om förbindelsen. Den sista frågan var "Supabase
Realtime eller PeerJS, eller vill du pröva båda först som jag föreslår?";
min tolkning av svaret är att **båda prövas först**, i fas M3, innan
valet blir slutgiltigt. Planen genomförs en fas i taget.

| Fas | Innehåll | Status |
|---|---|---|
| M0 | Samma resultat i alla webbläsare | Klar 2026-11-17, se `progress.md` |
| M1 | Orderkö och turer, utan nätverk | Klar 2026-11-17, se `progress.md` |
| M2 | Kontrollsummor som upptäcker att spelen glider isär | Klar 2026-11-17, se `progress.md` |
| P | Prestanda med 400 enheter (P1–P4) | Klar 2026-11-18, utan användarens mätning; P4 inte gjord. Se nedan och `progress.md` |
| M3 | Förbindelse och lobby med rumskod | Inte påbörjad |
| M4 | Väntan, paus, återanslutning och vinst när någon försvinner | Inte påbörjad |
| M5 | Avslutning | Inte påbörjad |

Principen: båda spelarna kör samma simulering, och **bara order skickas**
mellan dem. Då måste samma frö och samma order ge samma spel, steg för
steg, på båda enheterna.

### Vad undersökningen visade

Hela underlaget står i `progress.md` (2026-11-16, "Undersökning inför
multiplayer").

**Håller redan**

- Samma frö och samma inspelade order ger samma spel: 16 matcher på
  sammanlagt 636 957 steg jämförda steg för steg med en kontrollsumma av
  hela spelläget, utan en enda skillnad (`src/sim/determinism.test.ts`).
- Simuleringen använder ingen slump efter att kartan är skapad, ingen
  klocka och inget globalt tillstånd utanför spelläget.
- All spelarpåverkan under en match går genom `applyCommand` med ett
  enda orderformat, som är ren data och tål att skickas som JSON.
- Spelläget går att spara som JSON och ladda igen mitt i en match utan
  att spelet ändras (184 KB med 400 enheter, 21 KB komprimerat).
- Simuleringen går i fasta steg om 50 ms, oberoende av bildfrekvensen,
  och grafiken ändrar aldrig spelläget.

**Måste ändras**

- `Math.hypot`, `Math.sin`, `Math.cos` och `Math.atan2` i simuleringen.
  Deras sista decimal får skilja mellan webbläsarmotorer, och då glider
  spelen isär mellan t.ex. Chrome och Safari. Inte kunnat prövas här,
  där bara Chromium finns.
  **Åtgärdat i fas M0.**
- Order utförs i dag i samma ögonblick som spelaren ger dem. De måste
  gå genom en kö och utföras i ett bestämt steg hos båda.
- Gränssnittet väntar sig svaret på en order direkt (t.ex. "för lite
  mat"). Med en kö kommer svaret senare.
- Vilken sida som är "jag" är hårdkodad till sida 0 i `GameScene`.
- Prestandan i värsta fall: när 400 enheter söker ny väg i samma steg
  tar steget 163 ms på testmaskinen, mot en budget på 50 ms. (Åtgärdat i
  prestandafasen: längst 14 ms under jakten.)

### Förbindelsen: två alternativ

Båda är nya körtidsberoenden och kräver användarens godkännande
(CLAUDE.md). Sidan ligger på GitHub Pages, så ingen egen server finns.
Uppgifterna kommer från bibliotekens källkod och Supabases dokumentation,
lästa 2026-11-16; det som inte gick att bekräfta står sist.

| | A. WebRTC med PeerJS | B. Supabase Realtime (Broadcast) |
|---|---|---|
| Väg | Direkt mellan spelarna när det går | Via Supabases servrar |
| Fördröjning | Lägst: bara nätet mellan spelarna | Två hopp. Supabases egen mätning: 6 ms i median inne i tjänsten, plus spelarnas nät |
| Leverans | Säker och i ordning, om kanalen öppnas med `reliable: true` (förvalet är oordnat) | Inte garanterad, ingen uttalad ordning: vi får själva numrera och skicka om |
| Brandväggar och mobilnät | Omkring en femtedel av alla par behöver en relä (TURN). PeerJS har en gratis relä förinställd, utan utfästelser | Fungerar där WebSocket fungerar |
| Tjänster vi blir beroende av | PeerJS gratis signalserver och relä, utan utfästelser om drift. Egen server kräver Node, alltså inte GitHub Pages | Ett Supabase-projekt. Gratisnivån pausas efter 7 dagar utan databasaktivitet och måste då startas för hand |
| Kvoter | Inga | Gratis: 100 meddelanden/s och 2 miljoner/månad för hela projektet. Ett meddelande räknas en gång när det skickas och en gång per mottagare |
| Vad kvoten räcker till | – | Med en tur var 200:e ms: 20 räknade meddelanden/s per match, alltså 5 matcher samtidigt och omkring 27 matchtimmar i månaden |
| Återanslutning | Biblioteket återansluter bara till signalservern; förbindelsen mellan spelarna får vi bygga upp på nytt själva | Klienten ansluter och går in i kanalen igen av sig själv. Det som skickades under tiden är borta |
| Lobby | Rumskoden blir den ena spelarens id hos signalservern | Rumskoden blir kanalens namn; närvaro (Presence) visar vem som är där |
| Storlek | 24 KB komprimerat | 17 KB med bara `@supabase/realtime-js` (59 KB med hela klienten) |
| Underhåll | Senaste version juni 2025, nästan bara beroendeuppdateringar, 184 öppna ärenden | Aktivt, del av en betaltjänst |
| Säkerhet | Den som kan rumskoden kan ansluta | Den som kan rumskoden och den publika nyckeln kan skicka i kanalen |

**Rekommendation: B, Supabase Realtime, bakom ett eget gränssnitt så att
A kan läggas till senare.** Skälen:

1. Att få kontakt är det som oftast går fel i ett spel mellan två
   personer, och där är B förutsägbart: det är en vanlig WebSocket till
   en känd adress. A beror på båda spelarnas nätverk och på en gratis
   relä som ingen lovar något om.
2. Lobby, närvaro och återanslutning blir enklare: båda går in i samma
   kanal med samma rumskod, också efter ett avbrott.
3. Det som B saknar, säker leverans i ordning, måste lockstep ändå
   hantera: varje tur numreras, och varje meddelande bär också de
   senaste turernas order, så att ett tappat meddelande inte stoppar
   spelet.

Vad B kostar: fördröjningen genom en server, kvoterna, och att
gratisprojektet pausas om ingen använder databasen på en vecka. Det
sista behöver en lösning innan spelet lämnas åt sig självt: ett
schemalagt jobb som rör databasen, eller betalnivån.

**Innan valet är slutgiltigt** bör båda prövas en kväll från två riktiga
enheter, varav en telefon på mobilnät (fas M3). Faserna M0–M2 är
desamma vilket som väljs.

### Faser

Varje fas är en egen pull request och avslutas som vanligt: tester
gröna, inga konsolfel, skärmdump, uppdaterad minnesbank, och en lista
över det som saknas eller avviker. Storleken är en uppskattning i
arbetspass av den längd som stegen i "björnrasen komplett" tog.

**M0 – Samma resultat i alla webbläsare** (litet, ett halvt pass)

1. Byt `Math.hypot(a, b)` mot `Math.sqrt(a * a + b * b)` i simuleringen
   (sex ställen, bl.a. `tileDistance` och `moveUnit`). Kvadratroten och
   de fyra räknesätten är exakt bestämda av standarden; `hypot` är det
   inte.
2. Byt `Math.sin` och `Math.cos` i `separateUnits` (riktningen för två
   enheter på exakt samma punkt) mot en tabell med fasta riktningar, och
   `atan2`, `sin` och `cos` i datorspelarens `towerSpot` mot räkning med
   vektorer.
3. En ESLint-regel som förbjuder `Math.hypot`, `sin`, `cos`, `tan`,
   `atan2`, `pow`, `exp`, `log`, `Math.random` och `Date` i `src/sim/`.
4. Flytta kontrollsumman från testet till `src/sim/checksum.ts`.
5. Kör determinismtestet i Firefox och WebKit i CI och jämför
   kontrollsummorna med Chromiums.

**Test:** determinismtestet grönt; samma kontrollsummor i tre motorer;
balanstesterna körs om, eftersom sista decimalen i avstånd ändras och
matcherna därmed kan gå annorlunda.

**M1 – Orderkö och turer, utan nätverk** (medel, ett till två pass)

1. `src/sim/lockstep.ts`, ren logik: spelet delas i turer om 4 steg
   (200 ms). En order som ges under tur T utförs i början av tur T + 2
   (400 ms senare). En tur körs först när båda spelarnas order för den
   har kommit. Order utförs i fast ordning: sida 0 före sida 1, och
   varje sidas i den ordning de gavs. Värdena läggs i `src/data/`.
2. All inmatning går genom en enda `issue(order)` i stället för de sex
   ställen som i dag anropar `applyCommand`. Spel mot datorn går genom
   samma kö med fördröjningen 0, så att det finns en väg, inte två.
3. Gränssnittet får svar på två sätt: en förhandskontroll direkt
   (`checkCommand`, som inte ändrar något) och det verkliga utfallet som
   en händelse när ordern utförs.
4. Vilken sida spelaren har blir en inställning i stället för en
   konstant.

**Test:** två spel i samma process, kopplade med en förbindelse i minnet
som fördröjer, kastar om och tappar meddelanden, håller samma
kontrollsumma i varje tur. Alla befintliga tester gröna utan ändring i
spel mot datorn. Mätbart: en order syns hos båda 400 ms efter att den
gavs, ±50 ms.

**M2 – Kontrollsummor som upptäcker att spelen glider isär** (litet, ett
halvt pass)

1. Var 20:e steg (en gång i sekunden) skickar varje spelare
   kontrollsumman för sitt spelläge med turens meddelande. En
   kontrollsumma tar 0,4 ms med 400 enheter.
2. Skiljer de sig stannar båda spelen och visar "Spelen har glidit
   isär". Rummets värd skickar sitt spelläge (21 KB komprimerat med 400
   enheter), gästen laddar det, och spelet fortsätter.
3. I utvecklingsläge skrivs var lägena först skiljer sig.

**Test:** ett fel som läggs in med flit hos den ena spelaren upptäcks
inom en sekund; efter omsynkningen är kontrollsummorna lika igen.

**M3 – Förbindelse och lobby med rumskod** (medel, ett till två pass)

1. Ett gränssnitt `Transport` (skicka, ta emot, motspelaren kom eller
   försvann) med tre utföranden: i minnet för enhetstester, mellan två
   flikar i samma webbläsare för webbläsartester, och den valda tjänsten.
2. Startskärmen får "Spela mot datorn", "Skapa rum" och "Gå med i rum".
   Rumskoden är fem tecken ur ett alfabet utan förväxlingsbara tecken
   (inget 0, O, 1 eller I) och går också att dela som länk (`?room=`).
3. Värden bestämmer fröet och skickar det tillsammans med spelets
   version. Har spelarna olika version startar inte matchen. Värden är
   sida 0 och gästen sida 1. Ingen datorspelare.
4. Fördröjningen mäts när spelarna har fått kontakt, och antalet turers
   fördröjning väljs efter den.
5. Spelläget som skickas vid en omsynkning (fas M2) komprimeras eller
   delas upp: det är upp till 184 KB, och Supabase tar högst 256 KB per
   meddelande på gratisnivån. (Tillagt efter M2.)

**Test:** två flikar i Playwright skapar och går med i ett rum och
spelar en match i takt. Den riktiga tjänsten prövas av användaren på två
enheter, och här om nätverket tillåter det.

**M4 – Väntan, paus, återanslutning och vinst när någon försvinner**
(medel, ett till två pass)

1. Saknas motspelarens order när en tur ska köras väntar simuleringen.
   Efter 0,5 s visas "Väntar på motspelaren…". Bilden fortsätter ritas.
2. Efter 10 s utan livstecken: "Motspelaren har tappat förbindelsen" med
   en nedräkning från 60 s. När den är slut kan den som är kvar ta
   segern eller vänta vidare.
3. Paus är en order som alla andra och gäller därför i samma tur hos
   båda. Varje spelare får pausa tre gånger per match, högst 60 s åt
   gången.
4. Den som lämnar (knapp, eller stänger fliken) skickar ett avsked, och
   motspelaren vinner direkt. Kommer inget avsked gäller punkt 2.
5. Återanslutning: samma rumskod och ett id som sparas i fliken. Den som
   är kvar skickar sitt spelläge och de order som kommit sedan dess; den
   som återvänder spelar ikapp utan att rita och är sedan med igen. Att
   ladda om sidan går samma väg.

**Test:** förbindelsen i minnet bryts i 5 s och båda fortsätter i takt;
den bryts i 70 s och den som är kvar kan ta segern; den ena spelaren
stängs och återvänder, och kontrollsummorna är lika efteråt.

**M5 – Avslutning** (litet, ett halvt pass)

Returmatch från slutskärmen, den långsammaste enhetens takt visas när
den håller tillbaka spelet, och avstämning mot den här planen.

### Prestanda med 400 enheter

Mätt på testmaskinen (en kärna, Intel Xeon 2,3 GHz), utan ritning. Ett
steg har 50 ms på sig.

| Läge | 100 enheter | 200 | 400 | Dyrast |
|---|---|---|---|---|
| Stillastående | 0,5 ms (1 %) | 0,9 ms (2 %) | 1,9 ms (4 %) | Sikten, 83 % |
| Samlande | 0,8 ms (2 %) | 1,5 ms (3 %) | 2,6 ms (5 %) | Sikten 61 %, samlandet 22 % |
| Strid, arméerna möts på mitten | 1,6 ms (3 %), längst 4 | 2,2 ms (4 %), längst 9 | 4,1 ms (8 %), längst 19 | Striden 69 %, sikten 24 % |
| Strid, alla får var sitt mål i samma steg | 3,9 ms (8 %), längst 42 | 8,4 ms (17 %), längst 88 | 17,4 ms (35 %), längst 163 | Striden 84 %: vägsökning |

Dessutom, per order: en förflyttningsorder för 200 enheter tvärs över
kartan tar 16 ms, och hundra små samlarorder i samma steg 208 ms (2 ms
styck, det mesta för att kartans hinder räknas ut på nytt för varje
order).

**Slutsats.** Vanligt spel ryms med god marginal också på en enhet som
är flera gånger långsammare. Det som inte håller är när många enheter
söker väg i samma steg: redan på testmaskinen tar ett sådant steg tre
gånger budgeten, och det upprepas var tionde steg så länge de jagar sina
mål. Hur mycket långsammare en telefon eller en Raspberry Pi är har jag
inte kunnat mäta; `?stress=400` visar det.

**Åtgärder**, i den ordning de ger mest för minst arbete. Alla är rena
ändringar i `src/sim/` och ändrar inte reglerna, men P1 och P2 ändrar
vilket steg en enhet söker väg i, och därmed hur en match utvecklar sig.

| | Åtgärd | Väntad verkan | Arbete |
|---|---|---|---|
| P1 | Sprid ut omsökningen: enheter söker ny väg i olika steg (efter sitt id), och högst ett bestämt antal sökningar görs per steg; resten väntar i en kö i id-ordning | Det längsta steget från 163 ms till omkring 20 ms | Litet |
| P2 | Sök inte om när målet står kvar på samma ruta och vägen fortfarande är fri | Medelsteget under jakt från 17 ms till några få | Litet |
| P3 | Räkna om sikten bara för enheter som har bytt ruta, eller vartannat steg | Stillastående och samlande: från 1,9–2,6 ms till under 1 ms | Litet till medel |
| P4 | Räkna ut kartans hinder en gång per steg i stället för en gång per order och system; kasta bort uträkningen när en byggnad kommer eller försvinner | En order från 2 ms till en bråkdel; hundra order i ett steg från 208 ms till omkring 20 | Litet till medel; risken är en uträkning som inte kastas bort i tid |
| P5 | Slå upp enheter på id i en tabell som görs en gång per steg, i stället för att leta i listan för varje enhet | Några procent av striden | Litet |
| P6 | Leta närmaste fiende bland enheterna på rutorna intill, som kollisionen redan gör, i stället för bland alla | Märks först med många stillastående soldater | Litet till medel |
| P7 | Gruppförflyttning: en väg för hela gruppen i stället för en per enhet | 16 ms per order blir någon ms. Behövs inte om P1 och P4 räcker | Medel till stort |

Rumslig indelning för kollisioner, som nämndes i uppdraget, finns redan:
`separateUnits` jämför bara enheter på samma och angränsande rutor, och
kollisionen är 3–8 % av ett steg i strid och högst 19 % när
en hel armé marscherar.

Förslag: P1–P4 görs som en egen fas mellan M1 och M3, efter att
användaren har mätt med `?stress=400` på telefon och Raspberry Pi.
Tillsammans ungefär ett arbetspass. P5–P7 bara om mätningen visar att
det behövs.

**Genomfört 2026-11-18.** Användaren beställde fasen utan att vänta på
mätningen ("Merge och 2 enligt rekommendation"). Profileringen visade
något planen inte hade räknat med: av en vägsökning till ett mål gick
fyra femtedelar åt till att söka igenom hela kartan efter vad enheten
kan nå, inte till själva vägen.

| | Vad som gjordes | Uppmätt, 400 enheter |
|---|---|---|
| Ny | Nåbarheten räknas ut som regioner, en gång per rutnät. Ändrar inget i spelet | En sökning från 0,41 till 0,09 ms |
| P1 | Högst 40 sökningar per steg, de som väntat längst först. Ingen förskjutning efter id; taket sprider ut dem | Längsta steget under jakt från 232 till 14 ms |
| P2 | Som planen: vägen behålls när målet står kvar och vägen går att gå | Medelsteget under jakt från 21 till 6 ms |
| P3 | Gjord på annat sätt: sikten räknas om varje steg, men en rad i taget. Ändrar inget i spelet | Stillastående från 2,2 till 0,7 ms |
| P4 | **Inte gjord.** Hindren kostar 0,09 ms att räkna ut; det dyra per order var nåbarheten | Hundra order i ett steg från 253 till 93 ms ändå |
| P5–P7 | Inte gjorda, som planerat | En förflyttningsorder för 200 enheter tar fortfarande 21 ms (P7) |

Siffrorna före är mätta om samma dag och på samma maskin som siffrorna
efter, och är högre än i tabellen ovan. Om det räcker på en telefon och
en Raspberry Pi avgör fortfarande användarens mätning. Visar den att
striden är för dyr är P5 och P6 nästa steg: hälften av ett stridssteg
går nu åt till att varje enhet letar upp sitt mål bland alla och ser
efter om någon står på dess ruta.

### Inte kontrollerat

- Att spelet ger samma resultat i Safari och Firefox som i Chromium. Här
  finns bara Chromium.
- Hur lång tid ett steg tar på en telefon och på en Raspberry Pi.
- Att PeerJS gratis signalserver och relä fungerar i dag, och hur ofta
  två spelare behöver relän.
- Om Supabase Broadcast levererar i ordning, hur snabbt närvaron märker
  en tappad spelare, och om trafik i enbart Realtime hindrar att ett
  gratisprojekt pausas.
- Hur någon av tjänsterna beter sig när en telefon lägger fliken i
  bakgrunden.
- Ingen av tjänsterna har anropats från den här miljön; uppgifterna om
  dem är lästa, inte prövade. Flera av PeerJS och Cloudflares sidor gick
  inte att öppna härifrån, och de uppgifterna kommer från bibliotekets
  källkod och från sökresultat.

## Fler banor och fler raser (godkänt 2026-12-24)

Användaren bad om "fler banor, fler raser etc" och godkände förslaget
nedan samma dag med "Ja på allt, börja med banorna": de fyra banorna och
en ny karta varje match, tigrarna som nästa ras med startvärdena nedan,
och ordningen B1, R0, R1 före M3. Två av svaren är tolkade:

- Frågan om tigrarnas byggnader var ett antingen–eller. "Ja" läses som
  rekommendationen: björnarnas former i tigrarnas färger och med
  tigrarnas sigill till att börja med.
- Frågan vad "etc" avser var öppen. Den besvarades senare samma dag,
  se "Öppet" sist.

**Status:** fas B1 är genomförd och mergad 2026-12-24 (pull request
30), med de avvikelser som står under "Banor" nedan och i
`progress.md`; användaren godkände de ändrade värdena ("Ja på allt,
merga och kör R0"). Fas R0 är genomförd 2026-12-24, se "Utfall i fas
R0" under "Faser". Därefter godkände användaren försvarsfasen ("Ja på
allt, merga och kör försvarsfasen"), som går före tigrarna; dess första
del, F1, och dess andra, F2, är genomförda 2026-12-24. R1 och senare är inte påbörjade. Texten nedan är
förslaget som det godkändes, med utfallet tillagt där det skiljer sig.

### Vad som redan håller

- **Logiken och ritningen nämner inga enhets- eller byggnadstyper vid
  namn.** Allt läses ur tabellerna i `src/data/`, och datorspelaren
  väljer efter egenskaper (vem som bär, vem som slåss, vad som tränar
  soldater). En ny ras är därför mest data, bilder och urval.
- **Kartgeneratorn tar sina inställningar som ett argument**
  (`generateMap(rng, size, config)`). En ny bana kan vara en ny
  uppsättning värden.
- **Figurpipelinen är byggd för flera raser.** Tigern finns som ras
  (`races/tiger.toml`) med en färdig krigarfigur som inte används än, och
  sigill finns för tiger, apa och varg.

### Vad som måste ändras

- **Det finns inget rasbegrepp.** Alla enheter och byggnader ligger i en
  gemensam tabell, starten är densamma för alla, och datorspelaren letar
  bland alla byggnadstyper. Byggmenyn och bilderna är knutna till
  björnarnas typer.
- **Det finns en enda bana**, och utan `?seed=N` är det alltid samma
  karta. Storleken 64×64 står på ett ställe men används av kamera,
  datorspelare och tester.
- **Startskärmen** väljer bara svårighetsgrad.

### Banor

Fyra banor, uppkallade efter trakter i Klomark. Alla är 64×64, speglade
kring mitten och rättvisa på samma sätt som i dag. Värdena är per
karthalva och är startvärden.

| Bana | Skogar | Bärfält | Klippor | Sjöar | Vad det gör med spelet |
|---|---|---|---|---|---|
| Granheden (dagens) | 12 om 12–30 träd | 4 | 5 | 2 om 8–20 rutor | Som i dag |
| Vindstäppen | 4 om 8–14 | 5 | 3 | 1 | Öppen mark: ungefär en fjärdedel så mycket trä, inga trånga pass, svårt att mura in sig |
| Bärnstensdjungeln | 18 om 20–40 | 6 | 2 | 1 | Tät skog med smala stigar: gott om trä och bär, arméer möts i köer |
| Dimsjöarna | 8 om 10–20 | 3 | 3 | 6 om 12–30 | Näs mellan sjöar: fisket bär ekonomin, och vägarna är få |

Dessutom **"ny karta varje match"**: utan `?seed=N` slumpas fröet, och
det visas på skärmen så att en karta kan spelas om.

Alla banor ritas till en början med samma träd, klippor och gräs.
Egna bilder per bana (djungelträd, stäppgräs) är ett senare steg.

**Utfall i fas B1 (2026-12-24).** Två banor fick andra värden än i
tabellen, efter mätning:

- **Vindstäppen: 8 skogar om 10–18 träd**, inte 4 om 8–14. Med tabellens
  värden tog träet slut på hela kartan efter 36 minuter mellan två
  datorspelare, och ingen kunde träna soldater efter det. Banan har nu
  knappt hälften av Granhedens trä i stället för en fjärdedel.
- **Dimsjöarna: 7 sjöar om 30–55 rutor**, inte 6 om 12–30. Med tabellens
  värden var vattnet 6,5 % av kartan och bildade inga näs; nu 15 %.

De gällande värdena och vad de ger står i speldesigndokumentet, avsnitt
9. Fröet lottas mellan 1 och 99 999 och visas på slutskärmen, där
knappen "Samma karta" spelar om kartan.

### Raser

Riktningen står i speldesigndokumentet, avsnitt 5: Tigrar (Glödklorna),
Apor (Lianbrödraskapet) och Vargar (Månflocken). Förslaget är att börja
med tigrarna, eftersom deras krigarfigur redan finns.

**Tigrarna, startvärden** (björnarnas inom parentes):

| | Liv | Fart, rutor/s | Skada | Övrigt |
|---|---|---|---|---|
| Arbetare | 30 (40) | 3,0 (2,5) | 3 (3) | Samma pris |
| Närstridare | 70 (100) | 2,9 (2,2) | 13 (10) | Ingen rustning (1); ett slag per 1,0 s (1,2) |
| Kastare | 45 (60); 50 sedan fas R1b | 2,6 (2,0) | 9 (8) per kast | Räckvidd 6 (7) |
| Byggnader | 75 % av björnarnas | | | Samma priser |

Namn på tigrarnas enheter och byggnader föreslås i fas R1, innan något
av dem byggs.

**Mål för balansen:** när två datorspelare på Medel möts, en av varje
ras, vinner vardera mellan 40 och 60 % över tolv frön på varje bana.

### Faser

| Fas | Innehåll | Syns för spelaren | Arbete |
|---|---|---|---|
| B1 (genomförd 2026-12-24) | Fyra banor som data, val av bana på startskärmen, ny karta varje match. Rättvisetestet och balanstestet körs på varje bana | Ja | Ett arbetspass |
| R0 (genomförd 2026-12-24) | Rasbegreppet: `src/data/races.ts` säger vilka enheter, byggnader och vilken start en ras har; varje sida har en ras; byggmeny, datorspelare och bilder går efter den. Bara björnar finns | Nej | Ett arbetspass |
| F1 (genomförd 2026-12-24) | Försvarsfasen, del 1: uppgraderingarna Stenmur (palissad och port: dubbelt liv, 2 i rustning) och Stentorn (vakttorn: 800 liv, 12 i skada, 7 i räckvidd) i Smedjan, med bilder i sten | Ja | Ett arbetspass |
| F2 (genomförd 2026-12-24) | Försvarsfasen, del 2: byggnaderna Örtstuga (110 trä, 350 liv, 2×2, 25 s, fliken Försvar; läker egna enheter inom 4 rutor med 2 liv per sekund) och Bytesbod (100 trä, 350 liv, 2×2, 25 s, fliken Ekonomi; byter 100 trä mot 50 mat och 100 mat mot 50 trä) | Ja | Ett arbetspass |
| R1a (genomförd 2026-12-24) | Tigrarna går att spela: enheter och byggnader som data med de godkända namnen, två nya figurer (Strövare, Gnistkastare), tretton byggnader i tigrarnas färger, val av klan och motståndare på startskärmen | Ja | Ett arbetspass |
| R1b (genomförd 2026-12-24) | Balansen mellan tigrar och björnar: två datorspelare på Medel, en av varje ras, ska vinna mellan 40 och 60 % var över tolv frön på varje bana. Ett värde ändrat: Gnistkastaren 50 liv (45) | Ja | Ett arbetspass |
| S1 (genomförd 2026-12-25) | Björnarnas försvar, första delen av "Rasernas styrkor" nedan: Vakttornet gör 10 i skada (9) och 14 som Stentorn (12); Örtstugan läker 3 liv/s (2). Tigrarnas torn och hydda behåller de gamla värdena. Balansen mäts om | Ja | Ett arbetspass |
| R2 (genomförd 2026-12-25) | Tigrarnas särdrag: bakhåll. En tiger intill skog syns för fienden först på 3 rutors håll | Ja | Ett arbetspass |
| R3 | Vargarna, med flockbonus | Ja | Som R1 och R2, plus en ny rasfigur |
| R4a (genomförd 2026-12-25) | Aporna går att spela: enheter och byggnader som data med de godkända namnen och värdena, en ny rasfigur i tre versioner (Plockare, Stavbroder, Slungare), tretton byggnader i apornas färger, slungans sten, tre klaner på startskärmen | Ja | Ett arbetspass |
| R4b | Balansen mellan apor och björnar och mellan apor och tigrar: 40–60 % på varje bana, 48 matcher per bana och par | Ja | Ett arbetspass |
| B2 | Vid behov: en bana med bergsrygg och pass, större och mindre kartor, egna bilder per bana | Ja | Ett till två arbetspass |

Varje fas är en egen pull request. Faserna B1 och R0 är oberoende av
varandra.

**Utfall i fas R0 (2026-12-24).** Rasen är en uppräkning av typer och
en start (`RACES` i `src/data/races.ts`), och varje sida bär sin ras i
tillståndet. Start, vinstregel, datorspelarens urval, bildladdning och
stresskörning går efter den. Två saker blev annorlunda än raden säger:
byggmenyn fick inget eget urval per ras, utan följer rasen genom att ett
test håller en ras enheter till dess egna byggnader; och bilderna står
kvar per typ, det är bara laddningen som går efter rasen. Rasen går inte
att välja än. Hela avstämningen står i `progress.md`.

**Försvarsfasen (godkänd 2026-12-24).** Användarens önskemål var "Fler
byggnader, uppgradera pallisad till sten etc. Bättre vakttorn osv".
Förslaget som godkändes:

| Del | Vad | Startvärden |
|---|---|---|
| Stenmur | Uppgradering i Smedjan | 150 mat, 200 trä, 60 s. Palissad och Port: dubbelt liv, 2 i rustning, ritas i sten |
| Stentorn | Uppgradering i Smedjan | 100 mat, 150 trä, 50 s. Vakttorn: 800 liv, räckvidd 7, skada 12 |
| Örtstuga | Ny byggnad | Läker egna enheter inom 4 rutor med 2 liv per sekund |
| Bytesbod | Ny byggnad | Byter trä och mat 2 mot 1 |

Sten är ingen egen resurs. Fasen är delad i F1 (uppgraderingarna) och F2
(byggnaderna).

**Utfall i fas F1 (2026-12-24).** Båda uppgraderingarna är byggda med
tabellens värden. De ligger i `UPGRADE_DEFS` som ett eget slag,
uppgraderingar för byggnader, och går genom Smedjans kö som de andra.
Byggnader som står byggs om när uppgraderingen blir klar och behåller
sin andel av livet. Datorspelaren köper dem inte, så balansen mot den är
orörd. Hela avstämningen står i `progress.md`.

**Värden för fas F2 (godkända 2026-12-24 med "Ja på allt, merga och kör
F2").**

| | Örtstuga | Bytesbod |
|---|---|---|
| Storlek | 2×2 | 2×2 |
| Pris | 110 trä | 100 trä |
| Liv | 350 | 350 |
| Byggtid | 25 s | 25 s |
| Flik | Försvar | Ekonomi |
| Funktion | Läker egna enheter inom 4 rutor med 2 liv per sekund, även under strid; flera stugor läggs inte ihop | Två knappar: 100 trä mot 50 mat, och 100 mat mot 50 trä, direkt |

**Utfall i fas F2 (2026-12-24).** Båda byggnaderna är byggda med
tabellens värden och egna bilder. Läkningen är ett eget steg i
simuleringen (`healUnits`), och bytet ett nytt kommando (`trade`) som
går samma väg som alla andra order. Datorspelaren bygger ingen av dem;
fem hela matcher mellan två datorspelare ger samma kontrollsumma som
före fasen. Försvarsfasen är därmed klar. Hela avstämningen står i
`progress.md`.

**Fas R1, tigrarna (namn och uppdelning godkända 2026-12-24).** Fasen
började med ett namnförslag, som användaren godkände med "Kör som
rekommenderas" tillsammans med fyra punkter: tigrarna får motsvarigheter
till Örtstuga och Bytesbod med samma värden; samma fem uppgraderingar
med samma namn och värden; björnarnas former i tigrarnas färger med
tigrarnas sigill och lagfärgen kvar på detaljerna; och uppdelningen i
R1a (går att spela) och R1b (balans).

| Björnarna | Tigrarna |
|---|---|
| Samlare, Ramkrigare, Ramkastare | Strövare, Glödklo, Gnistkastare |
| Storide, Visthus, Krigshall, Ide | Glödhov, Djungelgömma, Klohall, Lya |
| Odling, Fiskehytta, Vakttorn, Smedja | Fruktlund, Fiskebrygga, Bambutorn, Glödhärd |
| Kastbana, Palissad, Port | Kastgård, Bambuvall, Bambuport |
| Örtstuga, Bytesbod | Balsamhydda, Bytestält |

**Utfall i fas R1a (2026-12-24).** Tigrarna är egna typer i
`UNIT_DEFS` och `BUILDING_DEFS` med startvärdena ur tabellen ovan
("Tigrarna, startvärden"), och `RACES.tiger` räknar upp dem. Ingen logik
i simuleringen ändrades: den gick redan efter typ och ras. Startskärmen
har två knappar för den egna klanen och motståndarens, och valet laddar
om sidan som valet av bana. Tre figurer och tretton byggnader är byggda
med Blender. Två saker blev annorlunda än förslaget: taken är
bärnstensfärgade i stället för tegelröda, eftersom rött är fiendens
lagfärg, och startskärmens text krymper på de minsta skärmarna för att
klanraden ska få plats. Matcher mellan björnar är oförändrade, steg för
steg. Balansen mellan raserna är mätt men inte inställd; det är fas
R1b. Hela avstämningen står i `progress.md`.

**Utfall i fas R1b (2026-12-24).** Mätt med två datorspelare på Medel,
en av varje ras, tolv frön per bana och varje frö spelat två gånger med
sidorna bytta (24 matcher per bana). Med startvärdena vann tigrarna 54
% på Bärnstensdjungeln, 42 % på Dimsjöarna, 46 % på Granheden och 42 %
på Vindstäppen: inom målet på alla fyra. Med tolv frön till (13–24)
föll Granheden till 29 %, och över alla 192 matcher vann tigrarna 44 %.
Ett värde är därför ändrat: Gnistkastaren har 50 liv i stället för 45.
Med det vinner tigrarna 50 %, 50 %, 50 % och 42 % (Bärnstensdjungeln,
Dimsjöarna, Granheden, Vindstäppen) över 48 matcher per bana, och
ligger inom målet på alla fyra banor i båda halvorna av fröna var för
sig. Fyra andra ändringar prövades och förkastades, se `progress.md`.
Det viktigaste fyndet är hur känslig balansen är: 5 liv till för
Glödklon ger 78 % i stället för 44.

### Rasernas styrkor (godkänt 2026-12-25)

Användaren skrev 2026-12-24, under fas R1b: "Olika raser bör ha olika
styrkor. En ras kan vara bättre på att skaffa förnödenheter, en är
bättre på försvar etc". Förslaget nedan godkändes 2026-12-25 med "Ja på
allt", med värdena och ordningen. Varje ras är bäst på en sak och sämst
på en annan, uttryckt i värden i `src/data/`:

| Ras | Bäst på | Sämst på | Finns redan | Läggs till |
|---|---|---|---|---|
| Björnar (Järnramarna) | Försvar | Fart | Mest liv, rustning, byggnader med fullt liv | Vakttornet gör 10 i skada (9) och Stentornet 14 (12); Örtstugan läker 3 liv/s (2). *Byggt i fas S1* |
| Tigrar (Glödklorna) | Anfall | Försvar | Snabbast, hårdast slag; byggnader med 75 % liv | Bakhåll (fas R2). Bambutornet behåller 9 i skada (12 i sten) och Balsamhyddan 2 liv/s. *Tornet och hyddan gjorda i fas S1* |
| Apor (Lianbrödraskapet) | Förnödenheter | Närstrid | Inte byggd | Arbetaren samlar 1,25 per sekund (1,0) och bär 12 (10); byggnader byggs 25 % fortare; enheter 20 % billigare med mindre liv; slungor |
| Vargar (Månflocken) | Räder och rörlighet | Byggnader | Inte byggd | Flockbonus nära varandra; snabbaste soldaterna; byggnader med 60 % liv |

Värdena är startvärden. Målet för balansen är detsamma (40–60 % mellan
varje par av raser på varje bana), och fas R1b visade att varje sådan
ändring måste mätas om.

**Rättelse:** i förslaget som användaren godkände stod Vakttornets
dåvarande skada som 8. Den var 9 (och 12 som Stentorn). Målvärdena 10
och 14 är de godkända och är de som är byggda; Bambutornet har kvar 9
och 12.

**Godkänd ordning:** en liten fas för björnarnas försvar (S1, tornens
skada och Örtstugans läkning, med ny mätning), därefter R2 (tigrarnas
bakhåll), sedan aporna (R4) före vargarna (R3), eftersom aporna är
rasen som är bäst på förnödenheter.

**Utfall i fas S1 (2026-12-25).** Vakttornet gör 10 i skada och 14 som
Stentorn, Örtstugan läker 3 liv per sekund; Bambutornet gör 9 och 12
och Balsamhyddan läker 2. Uppgraderingen Stentorn ger därför björnarnas
torn 4 i skada och tigrarnas 3, och knappen i Smedjan respektive
Glödhärden säger det. Balansen är mätt om med samma mått som i fas R1b
(24 frön, båda sidor, 48 matcher per bana): tigrarna vinner 46 % på
Bärnstensdjungeln, 44 % på Dimsjöarna, 50 % på Granheden och 42 % på
Vindstäppen, 45 % av alla 192 (48 % före fasen). Det är inom målet på
alla fyra banor över 48 matcher, men **inte i varje halva av fröna**:
på frö 1–12 vinner tigrarna 38 % på Dimsjöarna och 33 % på Vindstäppen.
Inget av tigrarnas värden är ändrat; två ändringar prövades och gav
inget bättre. Hela avstämningen står i `progress.md`.

**Utfall i fas R2 (2026-12-25).** En tiger som står intill ett träd
(en av de åtta rutorna runt den) syns för fienden först när något av
fiendens är inom 3 rutor, och kan till dess inte angripas. Den som slår
eller kastar syns i 3 sekunder. Det gäller också mot datorspelaren och
med dimman avstängd. En egen tiger i bakhåll ritas blekare med ett grönt
blad över sig, och panelen säger "I bakhåll". Balansen mätt om (192
matcher): tigrarna vinner 54 % på Bärnstensdjungeln, 44 % på
Dimsjöarna, 48 % på Granheden och 42 % på Vindstäppen, 47 % av alla (45
% före fasen). Inom målet på alla fyra banor över 48 matcher; på frö
1–12 ligger Vindstäppen på 38 %. Datorspelaren utnyttjar inte bakhållet
med flit. Hela avstämningen står i `progress.md`.

### Förslag: aporna, fas R4 (godkänt 2026-12-25 med "Ja")

Lagt fram för användaren 2026-12-25 efter fas R2 och godkänt samma dag
("Ja"). Fas R4a är genomförd, se "Utfall i fas R4a" nedan. Klanen, ledaren och
hemvisten står sedan förut i speldesigndokumentet (Lianbrödraskapet,
Mäster Okobo Silverhand, Trädstaden Tusengren), och styrkorna är
godkända i tabellen ovan. Det nya här är namnen och de exakta värdena.

**Enheter** (björnarnas värden inom parentes)

| | Namn | Pris | Liv | Fart | Strid | Övrigt |
|---|---|---|---|---|---|---|
| Arbetare | Plockare | 40 mat (50) | 30 (40) | 2,5 (2,5) | 3 i skada (3) | Samlar 1,25/s (1,0), bär 12 (10) |
| Närstridare | Stavbroder | 48 mat, 20 trä (60, 25) | 75 (100) | 2,4 (2,2) | 8 i skada (10), ett slag per 1,2 s (1,2) | Ingen rustning (1) |
| Slungare | Slungare | 36 mat, 20 trä (45, 25) | 45 (60) | 2,2 (2,0) | 7 per sten (8), en sten per 1,1 s (1,4), räckvidd 7 (7) | Slår 3 i närstrid (3) |

Träningstider, synfält och befolkning är björnarnas.

**Byggnader:** en för var och en av björnarnas, med samma pris, storlek
och funktion. Byggtiden är 75 % av björnarnas (godkänt), avrundad till
hela sekunder. Livet föreslås till 85 % av björnarnas (nytt värde:
björnarna har 100 %, tigrarna 75 % och vargarna ska ha 60 %).

| Björnarnas | Apornas | Byggtid, s | Liv |
|---|---|---|---|
| Storide | Kronträd | – | 1275 (1500) |
| Visthus | Korgloft | 15 (20) | 340 (400) |
| Krigshall | Stavgård | 26 (35) | 595 (700) |
| Ide | Trädkoja | 11 (15) | 255 (300) |
| Odling | Nötlund | 15 (20) | 170 (200) |
| Fiskehytta | Näthydda | 19 (25) | 298 (350) |
| Vakttorn | Liantorn | 23 (30) | 425 (500) |
| Smedja | Silversmedja | 26 (35) | 510 (600) |
| Kastbana | Slungplan | 23 (30) | 425 (500) |
| Palissad | Flätverk | 3 (4) | 213 (250) |
| Port | Flätport | 11 (15) | 340 (400) |
| Örtstuga | Salvkoja | 19 (25) | 298 (350) |
| Bytesbod | Byteskoja | 19 (25) | 298 (350) |

- **Odling och fiske:** arbetarens 1,25/s gäller bär och ved. Åker och
  fiske styrs av byggnadens takt, så för att apornas försprång ska
  gälla all insamling föreslås Nötlunden ge en mat per 2,0 s (2,5) och
  Näthyddan en per 1,3 s (1,6).
- **Torn och läkning** som tigrarnas: Liantornet gör 9 i skada (12 i
  sten), Salvkojan läker 2 liv/s. Bara björnarna har de starkare.
- **Samma fem uppgraderingar** med samma namn och värden, i
  Silversmedjan.
- **Ingen ny regel.** Tigrarna har bakhållet och vargarna får
  flockbonusen; apornas särdrag är ekonomin och ligger helt i värden.
- **Bilder:** en ny rasfigur (apa) i tre utföranden med samma rigg och
  animationer som de andra, tretton byggnader i björnarnas former med
  apornas färger (mörkt trä, lövgröna tak) och apornas sigill, som
  redan finns, och en liten rund sten som slungans projektil.
- **Startskärmen:** klanknapparna bläddrar mellan tre klaner.
  Adressparametrar `?race=ape` och `?enemy=ape`.
- **Datorspelaren** spelar aporna utan ändring, med samma blandning av
  närstridare och kastare som i dag.

**Uppdelning** som för tigrarna: **R4a** (aporna går att spela) och
**R4b** (balansen: 40–60 % mellan apor och björnar och mellan apor och
tigrar på varje bana, 48 matcher per bana och par).

**Utfall i fas R4a (2026-12-25).** Aporna går att spela med de
godkända namnen och värdena: tre enheter, tretton byggnader, samma fem
uppgraderingar, tre klaner på startskärmen, `?race=ape` och
`?enemy=ape`, och datorspelaren spelar dem utan ändring. Ingen logik i
`src/sim/` är ändrad. Det som inte stod i förslaget och som jag har
bestämt själv: hur figurerna ser ut, byggnadernas exakta färger,
avrundningen av halva liv och sekunder uppåt, att takten i
markeringspanelen skrivs med två decimaler ("Samlar 1,25/s"), och
pluralen "Stavbröder". **Balansen är inte mätt** (fas R4b). Hela
avstämningen står i `progress.md`.

### Hur det hänger ihop med multiplayer

Bana och ras blir en del av det två spelare måste vara överens om innan
matchen börjar. Fas M3 (lobbyn) blir enklare om de finns först, så
förslaget är B1, R0 och R1 före M3.

### Öppet

- Om förslaget "Rasernas styrkor" ovan godkänns, med vilka värden och i
  vilken ordning. *Besvarat 2026-12-25: "Ja på allt". Första delen är
  byggd i fas S1.*
- Om tigrarna ska få något tillbaka för björnarnas starkare torn redan
  nu, eller om det får vänta på bakhållet i fas R2, som stärker
  tigrarna. *Fas R2 är byggd: tigrarna gick från 45 % till 47 %.
  Inget stridsvärde är ändrat.*
- Om datorspelaren ska lära sig att lägga sig i bakhåll (ställa sina
  tigrar vid skogsbrynet och vänta), och om 3 rutor och 3 sekunder är
  rätt värden mot en människa. *Inte besvarat; värdena är planens och
  mina, se `progress.md`.*
- Om tigrarnas byggnader ska vara björnarnas former i tigrarnas färger
  och med tigrarnas sigill (litet arbete), eller egna former (stort).
  *Tolkat 2026-12-24 som det första, se överst. Bekräftat samma dag
  ("Kör som rekommenderas") och byggt så i fas R1a.*
- Vad "etc" avser utöver banor och raser. *Besvarat 2026-12-24: "Fler
  byggnader, uppgradera pallisad till sten etc. Bättre vakttorn osv".
  Det är ett nytt önskemål och inte en del av det godkända förslaget
  ovan: det behöver ett eget förslag med värden och faser, och
  användarens godkännande, innan något byggs.*
- Om datorspelaren klarar Vindstäppen, där trä är knappt, är inte
  prövat. Dess ekonomi kan behöva anpassas per bana. *Prövat i fas B1:
  den klarar banan med 8 skogar, inte med 4. Dess ekonomi är inte
  anpassad per bana.*
- Om generatorn får plats med sex sjöar eller arton skogar per halva och
  ändå ger en rättvis start är inte prövat; värdena kan behöva ändras.
  *Prövat i fas B1: alla 40 frön ger en godkänd och rättvis karta på
  alla fyra banor.*
- *Nytt i fas B1:* träd växer inte tillbaka, och på Vindstäppen och
  Dimsjöarna kan träet ta slut i en match på en dryg timme.
