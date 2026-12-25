# AnimalPlanet – speldesigndokument (GDD)

Status: **Godkänd 2026-11-12.**

Alla siffror i detta dokument är startvärden. De ligger i datafiler (`src/data/`)
och justeras i balansfasen, inte i logiken.

## 1. Översikt

AnimalPlanet är ett realtidsstrategispel (RTS) för webbläsaren med isometrisk
2D-vy. Spelaren leder en klan av talande, upprättgående djur i rustning, bygger
upp en bas, samlar resurser, tränar krigare och krossar fiendens huvudbyggnad.

Världen heter **Klomark**: en vild kontinent av granskog, djungel, stäpp och
berg där djurklanerna en gång levde åtskilda. När de gamla gränsstenarna föll
började klanerna göra anspråk på samma marker.

Allt innehåll är originellt. Inga namn, figurer, platser eller grafik lånas
från andra verk.

## 2. Kärnloop

1. **Samla** – arbetare hämtar mat och trä och lämnar vid huvudbyggnad/förråd.
2. **Bygg ut** – resurser blir fler arbetare, förråd närmare resurserna och en kasern.
3. **Rusta** – kasernen tränar soldater.
4. **Utforska och slåss** – hitta fienden genom krigsdimman, försvara basen, anfall.
5. **Vinn** – förstör fiendens huvudbyggnad innan fienden förstör din.

En match ska ta ungefär 10–20 minuter.

## 3. Vinst och förlust

- **Vinst:** fiendens huvudbyggnad (Storide) har 0 liv.
- **Förlust:** din egen Storide har 0 liv.
- När matchen avgörs fryser simuleringen och en slutskärm visas
  ("Seger" / "Nederlag") med knappen "Spela igen".
- Storiden kan inte byggas om i MVP:n.
- Inga djur dör. En enhet vars liv tar slut kapitulerar och flyr till en
  grotta, se avsnitt 15. Byggnader rasar när deras liv tar slut.

## 4. Kontroller

### Mus och tangentbord
| Handling | Kontroll |
|---|---|
| Markera en enhet/byggnad | Vänsterklick |
| Markera flera enheter | Vänsterklick + dra (dragruta) |
| Lägg till/ta bort i markering | Shift + vänsterklick |
| Avmarkera | Vänsterklick på tom mark, eller Esc |
| Flytta | Högerklick på mark |
| Attackera | Högerklick på fiendeenhet/-byggnad |
| Samla | Högerklick på resurs (med arbetare markerade) |
| Hjälp till att bygga | Högerklick på eget bygge (med arbetare markerade) |
| Arbeta på en Odling eller fiska | Högerklick på egen färdig Odling eller Fiskehytta (med arbetare markerade) |
| Laga | Högerklick på egen skadad byggnad (med arbetare markerade), eller knappen "Laga" |
| Bygga / träna | Knappar i kommandopanelen |
| Avbryt byggplacering | Högerklick eller Esc |
| Panorera kameran | Piltangenter / WASD, muspekaren mot skärmkanten, eller dra med mittenknappen |
| Hoppa till egen bas | H |

### Pekskärm (enkel variant, se öppen fråga 1)
| Handling | Kontroll |
|---|---|
| Panorera | Dra med ett finger |
| Markera | Tryck på enhet/byggnad |
| Dragruta | Håll inne 300 ms, dra sedan |
| Kommando (flytta/attackera/samla/laga) | Tryck på mål när enheter är markerade |
| Avmarkera | Knappen "Avmarkera" i HUD:en |

### HUD
- **Överkant:** mat, trä, befolkning som nuvarande/plats (t.ex. `12/15`).
  Enheter i kö räknas med i det nuvarande talet. När en enhet inte kan
  tränas för att platsen är full blir talet rött i 2,5 sekunder och ett
  kort meddelande visas: "Ingen plats – bygg ett Ide", eller
  "Befolkningstaket 200 är nått" när det hårda taket är nått.
- **Nederkant:** markeringspanel (namn, liv, vad enheten gör) och
  kommandopanel (bygg-/träningsknappar med kostnad, produktionskö).
- **Byggmenyn har tre flikar** (två beslutades av användaren 2026-11-15,
  när menyn hade vuxit till sju knappar; den tredje kom 2026-11-16 med
  palissaden, som förslag): **Ekonomi** (Visthus, Ide, Odling,
  Fiskehytta), **Armé** (Krigshall, Smedja, Kastbana: det som tränar och
  rustar soldater) och **Försvar** (Vakttorn, Palissad, Port: det som står
  och försvarar marken). Menyn öppnas på Ekonomi. Den flik man valde ligger kvar när man markerar om. Knappen
  "Laga" finns sist under alla flikarna. Vilken flik en byggnad hör till
  står i `BUILDING_DEFS` (`menu`). En flik är 108×40 px, stor nog att
  trycka på med ett finger.
- Ingen minikarta i MVP:n.

## 5. Raser

### MVP: Björnarna – Järnramarna
- **Hemvist:** Granheden, de kalla barrskogarna i norra Klomark.
- **Ledare:** Hövding Halvard Stenrygg.
- **Karaktär:** tunga, tåliga och långsamma. Tjock rustning, stora sköldar,
  byggnader av timmer och sten.
- **Spelidentitet:** bäst på försvar, sämst på fart. Mest liv, rustning,
  starkast byggnader, det hårdast skjutande tornet och den snabbast
  läkande stugan (se "Rasernas styrkor" nedan).

I MVP:n spelade både spelaren och AI:n Järnramarna. Sedan fas R1a väljer
spelaren klan för sig själv och för motståndaren på startskärmen
(Järnramarna, Glödklorna eller, sedan fas R4a, Lianbrödraskapet; se
"Val av klan" nedan). Lagen skiljs åt
med färg (spelare blå, fiende röd), också när båda spelar samma klan.

### Vad en ras är i spelet (fas R0, 2026-12-24)

En ras är tre saker: **vilka enheter** den har, **vilka byggnader** den
har, och **vad den börjar med** (huvudbyggnad, enheter och resurser).
Varje sida i en match har en ras.

- En sida bygger och tränar bara sin egen ras saker.
- Huvudbyggnaden är den byggnad rasen börjar med. Den sida som förlorar
  sin huvudbyggnad har förlorat, vad byggnaden än heter.
- Två sidor kan ha olika raser i samma match, och då olika start.
- Vad en enhet eller byggnad kan och kostar hör till enheten eller
  byggnaden, inte till rasen.

Sedan fas R1a (2026-12-24) finns två raser, björnarna och tigrarna, och
spelaren väljer på startskärmen både sin egen klan och motståndarens.
Sedan fas R4a (2026-12-25) finns en tredje, aporna.

### Tigrarna – Glödklorna (fas R1a, 2026-12-24)

- **Hemvist:** Bärnstensdjungeln. **Ledare:** Kejsarinnan Zharra Glödöga.
- **Karaktär:** snabba, slår hårt, tål lite. Ingen rustning. Byggnader av
  ljus bambu på sandstensgrund under bärnstensfärgade tak.
- **Spelidentitet:** bäst på anfall, sämst på försvar. Mer fart och
  skada än björnarna, mindre liv, byggnader med tre fjärdedelar av
  björnarnas liv, och ett svagare torn och en långsammare läkande hydda
  (se "Rasernas styrkor" nedan). Priser, träningstider och byggtider är
  björnarnas.

Namnen godkändes av användaren 2026-12-24 ("Kör som rekommenderas").
Enheternas värden står i avsnitt 7 och byggnadernas i avsnitt 8.

Balansen mot björnarna är inställd i fas R1b och mätt om i fas S1 och
R2, se avsnitt 7. Tigrarnas byggnader har björnarnas former i tigrarnas
färger och med tigrarnas sigill; egna former kan komma senare.

### Aporna – Lianbrödraskapet (fas R4a, 2026-12-25)

- **Hemvist:** Trädstaden Tusengren. **Ledare:** Mäster Okobo Silverhand.
- **Karaktär:** små och krumma med långa armar, silvergrå päls, ljust
  ansikte och lång svans. Tunika och pannband i lagfärgen. Byggnader av
  mörkt trä på mossig stengrund under djupgröna lövtak.
- **Spelidentitet:** bäst på förnödenheter, sämst på närstrid.
  Arbetaren samlar en fjärdedel fortare och bär en femtedel mer, åker
  och fiske ger mat en fjärdedel fortare, byggnader byggs på tre
  fjärdedelar av tiden, och enheterna kostar en femtedel mindre.
  Soldaten slår svagast av de tre rasernas och saknar rustning.
  Kastaren slungar sten: lättare kast än ett spjut, men oftare.
- **Ingen egen regel.** Tigrarna har bakhållet; apornas särdrag ligger
  helt i värdena.

Namnen och värdena godkändes av användaren 2026-12-25 ("Ja" på
förslaget). Enheternas värden står i avsnitt 7 och byggnadernas i
avsnitt 8. **Balansen mot björnar och tigrar är inte inställd än** (fas
R4b): värdena är startvärden. Apornas byggnader har björnarnas former i
apornas färger och med apornas sigill.

### Tigrarnas bakhåll (fas R2, 2026-12-25)

Tigrarnas särdrag. Värdena ligger i `RACES.tiger.ambush`.

- **En tiger som står intill skog är gömd.** "Intill" betyder att
  någon av de åtta rutorna runt tigerns egen ruta är ett träd. Det
  gäller alla tre enheterna (Strövare, Glödklo, Gnistkastare), också
  medan de går, och inte byggnader.
- **Fienden ser en gömd tiger först på 3 rutors håll**: när någon av
  fiendens enheter eller byggnader är högst 3 rutor från tigern, mätt
  som synfält (från mitten av betraktarens ruta, eller byggnadens mitt,
  till mitten av tigerns ruta). Alla enheter ser annars 6–8 rutor. En
  byggnad som håller på att byggas ser bara 2 rutor och upptäcker ingen.
- **En gömd tiger kan inte angripas.** Fiendens soldater vänder sig
  inte mot den, ett Vakttorn (räckvidd 6, 7 i sten) skjuter inte på
  den, en order att anfalla den avvisas, och en soldat som jagar en
  tiger tappar den när tigern når skogen utom 3 rutors håll.
- **Den som slår eller kastar röjer sig i 3 sekunder.** En tiger som
  har slagit ett slag eller kastat ett kast syns som vanligt i 3 s från
  slaget. Eftersom Glödklon slår en gång i sekunden och Gnistkastaren
  kastar oftare än var tredje sekund syns en tiger som slåss hela
  tiden. Bakhållet ger alltså första slaget, inte en strid ur det
  fördolda.
- **Det gäller också mot datorspelaren**, som annars ser hela kartan,
  och när krigsdimman är avstängd. Datorspelarens soldater går inte mot
  en gömd tiger nära sin bas förrän den har visat sig.
- **Det syns för ägaren:** en egen tiger i bakhåll ritas med 65 %
  opacitet och har ett ljusgrönt blad (en romb, 13 × 9 px med mörk
  kant) 8 px över livstapeln och 12 px till vänster om dess mitt.
  Markeringspanelen visar "I bakhåll" efter liv och syssla, t.ex. "Liv
  70/70 · I bakhåll". Fienden ser varken bladet eller tigern.
- **Björnarna har inget bakhåll.** Två tigerklaner gömmer sig för
  varandra på samma sätt.
- En tiger som har kapitulerat är inte gömd, och en kapitulerad enhet
  upptäcker ingen.

### Val av klan (fas R1a)

På startskärmen står två knappar bredvid varandra under texten, var och
en under en rubrik som säger vems klanen är och vilket djur den är:
"Din klan: björnar" över "Järnramarna ›" och "Motståndare: björnar" över
"Järnramarna ›". Ett tryck på en knapp byter till nästa klan
(Järnramarna, Glödklorna, Lianbrödraskapet och runt igen). Texten överst
följer valet: den nämner den egna klanens kasern och soldat och
motståndarens huvudbyggnad ("bygg en Klohall och träna Glödklor. Förstör
fiendens Storide"). Valet ligger kvar i fliken till nästa match, som
bana och svårighetsgrad. Om den valda matchen inte är den som väntar
bakom startskärmen laddas sidan om rakt in i matchen, som vid val av
bana. Knapparna är 216×44 px, och minst 140 px breda på en smal skärm;
rubrikerna är 14 px höga bokstäver på en rad om 24 px.

På en skärm som är för låg för allt (till exempel 320×568) ritas
startskärmens text mindre, i den största av storlekarna 16, 15, 14, 13
och 12 px som får plats. Titeln är högst en niondel av skärmens höjd
(41 px på en 375 px hög skärm, annars 48).

### Rasernas styrkor (godkänt 2026-12-25)

Användaren skrev 2026-12-24: "Olika raser bör ha olika styrkor. En ras
kan vara bättre på att skaffa förnödenheter, en är bättre på försvar
etc", och godkände förslaget nedan med "Ja på allt". Varje ras är bäst
på en sak och sämst på en annan, och skillnaderna ligger i värden i
`src/data/`.

| Ras | Bäst på | Sämst på | Hur det syns i värdena | I spelet |
|---|---|---|---|---|
| Björnar | Försvar | Fart | Mest liv, rustning, byggnader med fullt liv. Vakttornet gör 10 i skada och Stentornet 14; Örtstugan läker 3 liv/s | Ja (fas S1) |
| Tigrar | Anfall | Försvar | Snabbast och hårdast slag. Byggnader med 75 % liv; Bambutornet gör 9 i skada och 12 i sten; Balsamhyddan läker 2 liv/s. Bakhåll: intill skog syns de först på 3 rutors håll | Ja (bakhållet i fas R2) |
| Apor | Förnödenheter | Närstrid | Arbetaren samlar 1,25 per sekund (1,0) och bär 12 (10); åker och fiske ger mat 25 % fortare; byggnader byggs på 75 % av tiden och har 85 % av livet; enheter 20 % billigare med mindre liv; slungor | Ja (fas R4a); balansen inte inställd (R4b) |
| Vargar | Räder och rörlighet | Byggnader | Flockbonus nära varandra; snabbaste soldaterna; byggnader med 60 % liv | Nej (fas R3) |

Apornas och vargarnas värden är startvärden och mäts mot samma mål som
tigrarnas (40–60 % mellan varje par av raser på varje bana) när raserna
byggs. Godkänd ordning: björnarnas försvar (fas S1), tigrarnas bakhåll
(R2), aporna (R4) och sedan vargarna (R3).

### Efter MVP (endast riktning, inget implementeras nu)
| Ras | Klan | Ledare | Hemvist | Spelidentitet |
|---|---|---|---|---|
| Tigrar (i spelet sedan fas R1a) | Glödklorna | Kejsarinnan Zharra Glödöga | Bärnstensdjungeln | Snabba, hög skada, sköra. Bakhåll: svårupptäckta intill skog (i spelet sedan fas R2). |
| Apor (i spelet sedan fas R4a) | Lianbrödraskapet | Mäster Okobo Silverhand | Trädstaden Tusengren | Billiga och många, distansvapen (slungor), bygger snabbt. |
| Vargar | Månflocken | Flockmoder Ylva Frostnos | Vindstäppen | Flockbonus: starkare nära varandra. Rörliga räder, svaga byggnader. |

## 6. Resurser

| Resurs | Källa | Mängd per källa | Används till |
|---|---|---|---|
| Mat | Bärsnår | 150 | Arbetare, soldater |
| Mat | Odling (byggnad, se avsnitt 8) | tar aldrig slut | Arbetare, soldater |
| Mat | Fiske vid en Fiskehytta (byggnad, se avsnitt 8) | tar aldrig slut | Arbetare, soldater |
| Trä | Träd | 100 | Byggnader, soldater |

- Källor på kartan är ändliga och försvinner när de är tömda. Tömda träd blir
  gångbar mark.
- **Odling** (tillagt 2026-11-14 på användarens begäran, eftersom maten tog
  slut när bärsnåren var tömda): en byggnad som ger mat i oändlighet, men
  tydligt långsammare än bär. **En Samlare per Odling.** Samlaren hackar
  fram 1 mat var 2,5 s (24 mat/min utan gångväg, mot 60 för ett bärsnår),
  bär 10 åt gången och lämnar lasten i närmaste Visthus eller Storide,
  precis som bär. Uppmätt med en Odling intill Storidet: 20–22 mat/min per
  Samlare, mot 45–55 för bärsnår 4–6 rutor från Storidet. Värdena ligger i
  `BUILDING_DEFS.odling` (`cost`, `buildTime`, `work`). Startvärdena
  godkändes av användaren 2026-11-14.
- **Fiske** (tillagt 2026-11-14 på användarens begäran): Samlare fiskar
  från fasta platser på stranden nära en Fiskehytta och bär fångsten till
  hyttan. Fisken tar aldrig slut. Fiske ger mat **snabbare än en Odling
  men långsammare än bär**: 1 mat var 1,6 s (37,5 mat/min utan gångväg).
  Uppmätt på sex kartor: 33–38 mat/min per Samlare. En hytta har högst 3
  fiskeplatser. Inga båtar, och ingen går på vatten. Värdena ligger i
  `BUILDING_DEFS.fiskehytta`. Värdena godkändes av användaren 2026-11-14.
- **Arbetsplatser:** varje källa har upp till 4 fasta arbetsplatser, på de
  öppna rutorna runt den. En arbetare tar en ledig plats och behåller den
  medan den bär hem lasten. Är alla platser tagna går arbetaren till
  närmaste källa av samma slag som har en ledig.
- Arbetare bär högst 10 enheter åt gången, samlar 1 enhet/s och måste lämna
  lasten vid Storide eller Visthus innan resursen räknas.
- Startresurser: 200 mat, 100 trä.
- **Befolkning** (ändrat 2026-11-14 på användarens begäran; tidigare ett
  fast tak på 30):
  - En sida har **plats** för så många enheter som dess färdiga byggnader
    ger: Storiden ger 5 och varje Ide (bostad) ger 5 till. En byggnad under
    uppförande ger ingenting än.
  - **Hårt tak: 200 per sida**, hur många bostäder man än bygger. Det
    motsvarar Storidet och 39 Iden. (Höjt från 50 den 2026-11-14 på
    användarens begäran. Den första skissen talade om ett maxtak på
    omkring 250.)
  - Varje enhetstyp har en **befolkningskostnad**; i dag kostar alla 1.
  - **Träning blockeras när platsen är full.** Enheter i produktionsköer
    räknas som upptagen plats, eftersom de behöver plats när de är klara.
  - **Förlorad bostad:** om en bostad förstörs och befolkningen överstiger
    platsen dör inga enheter, men ingen ny kan tränas förrän det finns
    plats igen. En enhet som redan står i kö tränas klart.
  - Alla värden ligger i datafilerna: `housing` per byggnad, `population`
    per enhet och `POPULATION_CONFIG.hardCap`.

## 7. Enheter (MVP)

| | Samlare (arbetare) | Ramkrigare (soldat) | Ramkastare (spjutkastare) |
|---|---|---| --- |
| Beskrivning | Björn i läderförkläde med korg och yxa | Björn i järnrustning med svärd och rundsköld | Björn i tunika och lädersele, med lädermössa, ett koger tallspjut på ryggen och ett i handen |
| Tränas i | Storide | Krigshall | Kastbana |
| Kostnad | 50 mat | 60 mat, 25 trä | 45 mat, 25 trä |
| Träningstid | 12 s | 18 s | 20 s |
| Liv | 40 | 100 | 60 |
| Skada / träff | 3 | 10 | Kast 8, slag på nära håll 3 |
| Rustning | 0 | 1 | 0 |
| Tid mellan slag | 1,5 s | 1,2 s | 1,4 s mellan kast, 1,8 s mellan slag |
| Räckvidd | Närstrid (angränsande ruta) | Närstrid (angränsande ruta) | 7 rutor; slår mot en enhet på rutan intill |
| Fart | 2,5 rutor/s | 2,2 rutor/s | 2,0 rutor/s |
| Synfält | 6 rutor | 7 rutor | 8 rutor |
| Kan | Samla, bygga, slåss på order | Slåss | Kasta spjut på enheter och byggnader, slå på nära håll |
| Befolkningskostnad | 1 | 1 | 1 |

**Tigrarnas enheter** (fas R1a, 2026-12-24; värdena godkändes med
förslaget för raserna, namnen med "Kör som rekommenderas"). Det som inte
står i tabellen är som hos björnarnas motsvarighet: pris, träningstid,
synfält, vad enheten kan och befolkningskostnad. Värdena ligger i
`TIGER_UNITS` i `src/data/units.ts`.

| | Strövare (arbetare) | Glödklo (soldat) | Gnistkastare (spjutkastare) |
|---|---|---|---|
| Motsvarar | Samlare | Ramkrigare | Ramkastare |
| Tränas i | Glödhov | Klohall | Kastgård |
| Liv | 30 (björnens 40) | 70 (100) | 50 (60); 45 före fas R1b |
| Skada / träff | 3 (3) | 13 (10) | Kast 9 (8), slag på nära håll 3 (3) |
| Rustning | 0 (0) | 0 (1) | 0 (0) |
| Tid mellan slag | 1,5 s (1,5) | 1,0 s (1,2) | 1,4 s mellan kast (1,4) |
| Räckvidd | Närstrid | Närstrid | 6 rutor (7) |
| Fart | 3,0 rutor/s (2,5) | 2,9 rutor/s (2,2) | 2,6 rutor/s (2,0) |

Uppgraderingarna Vapen, Rustning och Verktyg gäller tigrarnas enheter
på samma sätt som björnarnas.

**Apornas enheter** (fas R4a, 2026-12-25; namn och värden godkända med
"Ja" på förslaget). Det som inte står i tabellen är som hos björnarnas
motsvarighet: träningstid, synfält, vad enheten kan och
befolkningskostnad. Värdena ligger i `APE_UNITS` i `src/data/units.ts`.

| | Plockare (arbetare) | Stavbroder (soldat) | Slungare (slungkastare) |
|---|---|---|---|
| Motsvarar | Samlare | Ramkrigare | Ramkastare |
| Tränas i | Kronträd | Stavgård | Slungplan |
| Pris | 40 mat (björnens 50) | 48 mat, 20 trä (60, 25) | 36 mat, 20 trä (45, 25) |
| Liv | 30 (40) | 75 (100) | 45 (60) |
| Skada / träff | 3 (3) | 8 (10) | Sten 7 (spjut 8), slag på nära håll 3 (3) |
| Rustning | 0 (0) | 0 (1) | 0 (0) |
| Tid mellan slag | 1,5 s (1,5) | 1,2 s (1,2) | 1,1 s mellan kast (1,4) |
| Räckvidd | Närstrid | Närstrid | 7 rutor (7) |
| Fart | 2,5 rutor/s (2,5) | 2,4 rutor/s (2,2) | 2,2 rutor/s (2,0) |
| Samlar | 1,25/s vid bär och träd (1,0), bär 12 (10) | – | – |

En Plockare får en vara var 0,8:e sekund (16 steg) där en Samlare får
en varje sekund, och fyller korgen med 12 på 9,6 s. Markeringspanelen
visar "Samlar 1,25/s" (takten skrivs med två decimaler sedan fas R4a;
förut hade 1,25 visats som 1,3). Slungarens sten är en egen bild: en
rund ljusgrå sten, utan lagfärg. Uppgraderingarna Vapen, Rustning och
Verktyg gäller apornas enheter som de andras.

**Balansen mot björnarna (fas R1b, 2026-12-24).** Ett värde är ändrat
från startvärdena: Gnistkastaren har 50 liv i stället för 45, och tål
då sju kast av en Ramkastare i stället för sex (fortfarande fem slag av
en Ramkrigare). Med det vinner tigrarna, när två datorspelare på Medel
möts, 50 % på Granheden, Bärnstensdjungeln och Dimsjöarna och 42 % på
Vindstäppen (48 matcher per bana: 24 frön, vart och ett med sidorna
bytta). Utfallet är mycket känsligt för värdena: med 75 liv för Glödklon
vinner tigrarna 78 %, eftersom den då tål åtta slag av en Ramkrigare i
stället för sju. Ändra därför inget av rasernas stridsvärden utan att
mäta om.

**Mätt om efter fas S1 och R2 (2026-12-25).** Med björnarnas starkare
torn (fas S1) vann tigrarna 46 %, 44 %, 50 % och 42 % (Bärnstensdjungeln,
Dimsjöarna, Granheden, Vindstäppen), 45 % av alla 192 matcher. Med
bakhållet (fas R2) vinner de 54 %, 44 %, 48 % och 42 %, 47 % av alla.
Inget stridsvärde är ändrat i de två faserna utöver tornet och stugan.

Stridsregler:
- Skada = anfallarens skada − målets rustning, minst 1.
- Ramkrigare som står stilla anfaller automatiskt fiender inom 6 rutor,
  Ramkastare inom 7. Samlare anfaller bara på order.
- En enhet som fått attackorder följer efter målet tills det kapitulerar
  eller försvinner in i krigsdimman.
- En enhet vars liv når 0 kapitulerar (avsnitt 15). Den slåss inte längre
  och kan inte anfallas.
- **Kollisionsradie (tillagt 2026-11-13):** varje enhet tar plats på marken:
  Ramkrigare 0,45 rutor i radie, Samlare 0,36. Två enheter håller sina
  mittpunkter minst summan av sina radier isär när de står still och när de
  slåss. Kollisionen är mjuk: en enhet som går knuffas undan långsammare än
  den går, så ingen fastnar i trängsel, men två enheter som möts kan
  passera genom varandra under ett ögonblick.
- En grupp som flyttas ställer upp sig på varannan ruta runt målpunkten.
- Runt ett mål finns bara plats för så många anfallare som det finns rutor
  intill. Övriga väntar på närmaste lediga ruta och går in när en plats
  blir ledig.

**Ramkastaren och strid på avstånd** (infört 2026-11-16 på användarens
begäran; namn, vapen och värden godkända av användaren som förslag att
justera efter att ha prövat; värdena ligger i `UNIT_DEFS.ramkastare`):
- **Den kastar** korta, tunga tallspjut med järnspets på allt den
  anfaller: enheter och byggnader. Räckvidden är **7 rutor**, räknat till
  en enhets mitt och till en byggnads närmaste kant.
- **Den stannar så fort den når.** En Ramkastare som får en attackorder
  går tills målet är inom räckvidd och kastar därifrån, så långt från
  målet den kan. Flera Ramkastare ställer sig på var sin ruta längs
  räckviddens rand i stället för att tränga sig in mot målet.
- **Ett kast var 1,4:e sekund, 8 i skada** minus målets rustning. (Till
  och med 2026-11-16 var det 1,8 s, och priset 50 mat och 40 trä: en
  datorspelare som tränade Ramkastare förlorade då 15 matcher av 16 mot
  en som lät bli. Med de nya värdena vinner den 10 av 24.) Spjutet
  flyger 10 rutor per sekund och följer sitt mål, som tornets pil: det
  träffar alltid om målet finns kvar. Skadan kommer när det landar.
- **På nära håll slår den i stället**, med en stöt med spjutet: mot en
  fiendeenhet på en ruta intill dess egen (också snett) gör den **3 i
  skada** var 1,8:e sekund och kastar inte. Mot en byggnad kastar den
  alltid, också när den står intill.
- **Sten, sax, påse:**

  | Möte | Vinner | Uppmätt i simuleringen |
  |---|---|---|
  | Ramkastare mot Vakttorn | Ramkastaren | Den når 7 rutor från tornets kant, tornet 6 från sin mitt. Fyra river ett torn på 21,8 s utan att bli beskjutna en enda gång |
  | Ramkrigare mot Ramkastare | Ramkrigaren | Den tar två spjut på vägen fram och vinner med 78 av 100 liv. Tre mot tre: alla Ramkastare kapitulerar, alla tre Ramkrigare står kvar med 78 liv |
  | Vakttorn mot Ramkrigare | Tornet | Två Ramkrigare som anfaller ett torn kapitulerar innan det faller; tornet har 60 av 500 liv kvar. Tre river det |

- **En enhet som träffas av ett spjut svarar.** Står den sysslolös, kan
  den slåss på egen hand och ser den kastaren, så anfaller den kastaren.
  Annars skulle en Ramkrigare stå och ta emot spjut från 7 rutors håll,
  eftersom den själv upptäcker fiender först på 6. Samlare svarar inte,
  och en enhet som gör något annat fortsätter med det.
- **Uppgraderingar:** Vapen ger +2 per nivå på både kastet och stöten.
  Rustning gäller Ramkastaren som alla andra. Ett spjut behåller den
  skada det kastades med.
- **Markeringspanelen** visar "Kast 8 · Räckvidd 7 · Slag 3 · Rustning 0".

## 8. Byggnader (MVP)

| | Storide (huvudbyggnad) | Visthus (förråd) | Krigshall (kasern) | Ide (bostad) | Odling (åker) | Fiskehytta | Vakttorn | Smedja | Kastbana | Palissad | Port | Örtstuga | Bytesbod |
|---|---|---|---|---|---|---|---|---| --- | --- | --- | --- | --- |
| Funktion | Tränar Samlare, avlämningsplats | Avlämningsplats nära resurser | Tränar Ramkrigare | Ger befolkningsplats | Ger mat utan slut, 1 Samlare | Fiske vid vatten, upp till 3 Samlare; avlämningsplats för fisk | Skjuter på fiender, ser långt | Uppgraderingar | Tränar Ramkastare | Stänger vägen för alla | Släpper igenom egna enheter, stänger för fiendens | Läker egna enheter inom 4 rutor med 2 liv per sekund | Byter trä mot mat och mat mot trä, 100 mot 50 |
| Kostnad | – (finns från start) | 80 trä | 150 trä | 30 trä | 60 trä | 100 trä | 120 trä | 150 trä | 130 trä | 6 trä per del | 40 trä | 110 trä | 100 trä |
| Byggtid (1 arbetare) | – | 20 s | 35 s | 15 s | 20 s | 25 s | 30 s | 35 s | 30 s | 4 s per del | 15 s | 25 s | 25 s |
| Liv | 1500 | 400 | 700 | 300 | 200 | 350 | 500 | 600 | 500 | 250 | 400 | 350 | 350 |
| Storlek | 3×3 rutor | 2×2 rutor | 3×3 rutor | 2×2 rutor | 2×2 rutor | 2×2 rutor | 1×1 ruta | 2×2 rutor | 2×2 rutor | 1×1 ruta per del | 1×1 ruta | 2×2 rutor | 2×2 rutor |
| Synfält | 9 rutor | 5 rutor | 6 rutor | 4 rutor | 3 rutor | 5 rutor | 8 rutor | 5 rutor | 5 rutor | 2 rutor | 3 rutor | 5 rutor | 5 rutor |
| Befolkningsplats | 5 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Bostaden heter olika för varje ras; björnarnas är Idet. Det byggs av
Samlare. Det är en låg timmerstuga under ett djupt halmtak, med ljus i
fönstren, skorsten, vedtrave och en bikupa på gården (bild sedan
2026-11-14; dessförinnan ett block med bokstaven I).

**Odlingen** (tillagt 2026-11-14) byggs av Samlare och är en åker, inte ett
hus:
- Enheter **går över den**; den spärrar ingen väg. Den kan anfallas och
  rivas som andra byggnader.
- **En Samlare åt gången** arbetar där, på åkerns bortre hörnruta, med
  ansiktet mot grödan. Den som byggde åkern börjar arbeta på den när den
  är klar. Högerklick på en färdig Odling skickar dit en markerad Samlare.
  Är åkern upptagen går Samlaren till närmaste egna lediga Odling inom
  sökradien; finns ingen behåller den sin uppgift.
- Rivs åkern söker Samlaren upp en annan ledig Odling, annars närmaste
  bärsnår.
- Kommandopanelens knappar visar tre rader: vad knappen gör, kostnaden och
  en kort beskrivning (t.ex. "Bygg Odling / 60 trä / Oändlig mat, 1
  Samlare"). Knappar som inte ryms på en rad fortsätter på nästa. En
  rad som är bredare än knappen (med 8 px luft på var sida) ritas
  mindre, som sämst 75 % av storleken; det gäller namnet sedan fas R1a
  ("Bygg Djungelgömma") och beskrivningen sedan förut.

**Fiskehyttan** (tillagt 2026-11-14) byggs av Samlare:
- Den **får bara stå intill vatten**: minst en ruta av fotavtrycket ska ha
  vatten sida vid sida med sig (hörn mot hörn räcker inte). Hyttan står på
  land.
- **Den får inte stå där den inte ger någon fiskeplats** (beslutat av
  användaren 2026-11-14): finns ingen strandruta som byggaren kan gå till
  inom hyttans räckvidd nekas platsen, med texten "Ingen fiskeplats här".
  En plats som ger en eller två fiskeplatser är tillåten.
- **Fiskeplatser:** de öppna strandrutorna (gräs med vatten på någon av
  fyra sidor) närmast hyttan, högst 3 rutor från den och **högst 3
  stycken**. En plats räknas bara om Samlaren kan gå dit; en strandremsa
  som är instängd av träd, klippor eller hyttan själv är ingen fiskeplats.
  En plats är en ruta: två hyttor som når samma strand delar på platserna.
- **En Samlare per plats.** Den står på land, vänd mot vattnet, och fiskar
  med spö. Den bär 10 åt gången till **hyttan**, inte till närmaste förråd.
  Hyttan tar bara emot fisk; bär och trä lämnas inte där.
- Den som byggde hyttan börjar fiska när den är klar. Högerklick på en
  färdig hytta skickar dit markerade Samlare. Är hyttan full går Samlaren
  till närmaste egna hytta med ledig plats inom sökradien; finns ingen
  behåller den sin uppgift.
- Rivs hyttan söker fiskarna upp en annan hytta, och blir annars
  sysslolösa eller går till närmaste bärsnår.
- Inga båtar, och ingen vägsökning på vatten.

**Vakttornet** (infört 2026-11-15 på användarens begäran; värdena är
förslag som väntar på godkännande och ligger i `BUILDING_DEFS.vakttorn`)
byggs av Samlare:
- Ett högt, smalt timmertorn på stenfot, med en plattform under ett
  spetsigt skiffertak och vimpel i lagfärg. Det står på **en ruta**.
- **Det skjuter av sig självt** på den närmaste fiendeenhet som dess sida
  ser inom **6 rutor** från tornets mitt. Det skjuter inte på byggnader,
  inte på enheter som har kapitulerat och inte medan det byggs.
- **Ett skott var 1,5:e sekund, 10 i skada** (9 före fas S1) minus
  målets rustning (9 mot en Ramkrigare, 10 mot en Samlare), alltså 6–7
  liv per sekund. En Glödklo som går fram till tornet är slagen efter
  sju skott (9,3 s), en Ramkrigare efter tolv (16,8 s). En
  Ramkrigare gör 8,3 per sekund mot tornet, som har 500 liv: fyra
  Ramkrigare river det på 15 sekunder.
- **Pilen** flyger 12 rutor per sekund och följer sitt mål, så den träffar
  alltid om målet finns kvar. Kapitulerar målet eller lämnar det spelet
  innan pilen är framme försvinner pilen utan att skada någon.
- **Barnvänligt som resten:** ett djur som tappar allt sitt liv
  kapitulerar och går till sin grotta. Tornet skjuter inte på det sedan.
- **Synfält 8 rutor**, mer än räckvidden, så det skjuter aldrig på något
  det inte ser. Det lyser upp dimman som andra byggnader.
- **Det kan lagas** som andra byggnader (30 trä för halva livet) och ryker
  och brinner när det är skadat. Det skjuter också när det är skadat.
- **Räckvidden visas** som en gul ring på marken när tornet placeras och
  när ett eget färdigt torn är markerat. Markeringspanelen visar "Skada
  10 · Räckvidd 6".

**Smedjan** (infört 2026-11-15 på användarens begäran; värdena är förslag
som väntar på godkännande och ligger i `src/data/upgrades.ts` och
`BUILDING_DEFS.smedja`) byggs av Samlare och ligger under fliken Försvar:
- En timmerverkstad med bred stenskorsten. Framför den står härden, som
  glöder, under ett skärmtak, och på gården ett städ med en hammare, ett
  vapenställ och en tunna att härda i.
- **Uppgraderingar köps en gång och gäller sedan alla sidans enheter** av
  de slag de avser, både de som finns och de som tränas senare:

  | Uppgradering | Gäller | Nivå I | Nivå II |
  |---|---|---|---|
  | **Vapen** | Ramkrigare och Ramkastare | +2 skada (Ramkrigare 10 → 12, kast 8 → 10): 100 mat, 50 trä, 40 s | +2 till (14 och 12): 175 mat, 100 trä, 60 s |
  | **Rustning** | Alla enheter | +1 rustning: 75 mat, 75 trä, 40 s | +1 till: 150 mat, 150 trä, 60 s |
  | **Verktyg** | Samlare | +20 % fart i allt samlande: 100 mat, 50 trä, 40 s | +20 % till: 175 mat, 100 trä, 60 s |

  Rustning dras från varje slag och varje pil, som förut; ett slag tar
  alltid minst 1. Verktyg gäller bär, trä, Odling och Fiskehytta.
- **Kö:** uppgraderingar beställs med knappar i Smedjans panel och ställs
  i kö, den första arbetas fram. Priset dras vid beställningen. En nivå
  av samma uppgradering åt gången: knappen är nedtonad med texten "Pågår"
  medan den arbetas fram, och "Fullt utvecklad" när alla nivåer finns.
  Ett tryck på en plats i kön avbryter den uppgraderingen och ger hela
  priset tillbaka; arbetet som var gjort går förlorat.
- **Förloppet syns på byggnaden:** en blå stapel över Smedjan visar hur
  långt den första i kön har kommit, med en prick för varje som väntar.
  Bara ägaren ser den. Panelen visar samma sak med kö och stapel.
- **När en uppgradering är klar** visas "Vapen I är klar" i 2,5 s.
- **Rivs Smedjan** går det den arbetade på förlorat utan återbetalning.
  Det sidan redan har köpt behåller den.
- **Värdena syns på enheten:** markeringspanelen har en tredje rad för en
  egen enhet. En Ramkrigare visar "Skada 10 · Rustning 1", en Samlare
  "Samlar 1/s · Rustning 0". Ett värde som en uppgradering har höjt följs
  av hur mycket: "Skada 14 (+4) · Rustning 2 (+1)".

**Stenmur och Stentorn** (fas F1, 2026-12-24; användaren bad om
"uppgradera pallisad till sten" och "bättre vakttorn" och godkände
värdena med "Ja på allt, merga och kör försvarsfasen"; de ligger i
`UPGRADE_DEFS.stoneWalls` och `stoneTowers`) är två uppgraderingar till i
Smedjan. De gäller byggnader i stället för enheter, har en nivå var och
kostar mat och trä som de andra; sten är ingen egen resurs.

| Uppgradering | Gäller | Pris och tid | Ger |
|---|---|---|---|
| **Stenmur** | Palissad och Port | 150 mat, 200 trä, 60 s | Dubbelt liv (Palissad 250 → 500, Port 400 → 800) och 2 i rustning |
| **Stentorn** | Vakttorn | 100 mat, 150 trä, 50 s | Liv 500 → 800, skada 10 → 14, räckvidd 6 → 7 rutor (före fas S1: skada 9 → 12, som tigrarnas torn har kvar) |

- **Alla sidans byggnader av slaget byggs om i samma ögonblick** som
  uppgraderingen blir klar, och de som byggs senare är av sten från
  början. En skadad byggnad behåller sin andel av livet: en palissad med
  100 av 250 har 200 av 500 efteråt. Detsamma gäller en som håller på
  att byggas.
- **Rustningen** dras från varje slag, kast och pil mot muren, som
  enheters rustning; ett slag tar alltid minst 1. En Ramkrigare (10 i
  skada) river en palissad av trä på 25 slag och en av sten på 63: muren
  håller två och en halv gånger så länge.
- **Priset för nya delar är detsamma** (Palissad 6 trä, Port och
  Vakttorn som förut). En hel lagning kostar också detsamma som förut,
  så varje enhet trä lagar mer liv på en byggnad av sten.
- **Det syns:** palissaden blir en murad stenmur med tinnar, porten får
  stenpelare med tinnar över portbladen, och tornets skaft och bröstvärn
  blir av sten; tak, sigill och vimpel är kvar. Lagfärgen sitter kvar
  som en list. Även byggnadsställningen och bilden som visas när en del
  placeras är av sten. Fienden ser också stenen.
- **I panelen:** knapparna heter "Stenmur" och "Stentorn" utan nivå, med
  "+100 % liv, +2 rustning" respektive "+60 % liv, +4 skada, +1
  räckvidd" (i tigrarnas Glödhärd "+3 skada"). I kön står "Mu" och "To".
  När den är klar visas "Stenmur är klar" i 2,5 s. Ett markerat eget
  torn visar "Liv 800/800 · Skada 14 · Räckvidd 7" och ringen för räckvidden blir en ruta större; en egen
  stenmur visar "Liv 500/500 · Rustning 2".
- **Tornet ser fortfarande längre än det skjuter** (8 rutor mot 7).
- **Datorspelaren köper dem inte.** Dess lista över uppgraderingar är
  oförändrad, och därmed balansen mot den. Se öppen fråga i
  `progress.md`.

**Tigrarnas byggnader** (fas R1a, 2026-12-24). Varje byggnad hos
björnarna har en motsvarighet hos tigrarna med samma pris, byggtid,
storlek, synfält, flik i byggmenyn och funktion, och med 75 % av livet
(avrundat till heltal). Värdena ligger i `TIGER_BUILDINGS` i
`src/data/buildings.ts`.

| Björnarnas | Tigrarnas | Liv | Funktion |
|---|---|---|---|
| Storide | **Glödhov** | 1125 | Huvudbyggnad, tränar Strövare |
| Visthus | **Djungelgömma** | 300 | Avlämningsplats |
| Krigshall | **Klohall** | 525 | Tränar Glödklor |
| Ide | **Lya** | 225 | +5 befolkning |
| Odling | **Fruktlund** | 150 | Mat utan slut, 1 Strövare |
| Fiskehytta | **Fiskebrygga** | 263 | Fiske vid vatten, 3 Strövare |
| Vakttorn | **Bambutorn** | 375 | Skjuter på fiender |
| Smedja | **Glödhärd** | 450 | Uppgraderingar |
| Kastbana | **Kastgård** | 375 | Tränar Gnistkastare |
| Palissad | **Bambuvall** | 188 | Stänger vägen |
| Port | **Bambuport** | 300 | Släpper igenom egna enheter |
| Örtstuga | **Balsamhydda** | 263 | Läker egna enheter |
| Bytesbod | **Bytestält** | 263 | Byter trä och mat |

**Apornas byggnader** (fas R4a, 2026-12-25). Varje byggnad hos
björnarna har en motsvarighet hos aporna med samma pris, storlek,
synfält, flik i byggmenyn och funktion. Byggtiden är 75 % av
björnarnas, avrundad till hela sekunder, och livet 85 %, avrundat till
heltal (halvor uppåt). Värdena ligger i `APE_BUILDINGS` i
`src/data/buildings.ts`.

| Björnarnas | Apornas | Liv | Byggtid | Funktion |
|---|---|---|---|---|
| Storide | **Kronträd** | 1275 | – | Huvudbyggnad, tränar Plockare |
| Visthus | **Korgloft** | 340 | 15 s (20) | Avlämningsplats |
| Krigshall | **Stavgård** | 595 | 26 s (35) | Tränar Stavbröder |
| Ide | **Trädkoja** | 255 | 11 s (15) | +5 befolkning |
| Odling | **Nötlund** | 170 | 15 s (20) | Mat utan slut, 1 Plockare; en mat per 2,0 s (2,5) |
| Fiskehytta | **Näthydda** | 298 | 19 s (25) | Fiske vid vatten, 3 Plockare; en mat per 1,3 s (1,6) |
| Vakttorn | **Liantorn** | 425 | 23 s (30) | Skjuter på fiender: 9 i skada |
| Smedja | **Silversmedja** | 510 | 26 s (35) | Uppgraderingar |
| Kastbana | **Slungplan** | 425 | 23 s (30) | Tränar Slungare |
| Palissad | **Flätverk** | 213 | 3 s (4) | Stänger vägen |
| Port | **Flätport** | 340 | 11 s (15) | Släpper igenom egna enheter |
| Örtstuga | **Salvkoja** | 298 | 19 s (25) | Läker egna enheter: 2 liv/s |
| Bytesbod | **Byteskoja** | 298 | 19 s (25) | Byter trä och mat |

Stenmur och Stentorn gäller apornas Flätverk (426 liv), Flätport (680)
och Liantorn (680 liv, 12 i skada, 7 i räckvidd). När det är fullt
säger spelet "Ingen plats – bygg en Trädkoja".

Stenmur och Stentorn gäller tigrarnas Bambuvall, Bambuport och Bambutorn
med samma faktorer för livet: Bambuvall 376 liv, Bambuport 600,
Bambutorn 600 liv, 12 i skada och 7 i räckvidd.

**Tigrarna försvarar sig sämre än björnarna** (fas S1, 2026-12-25, se
"Rasernas styrkor" i avsnitt 5): Bambutornet gör 9 i skada (björnarnas
Vakttorn 10) och 12 som Stentorn (14), och Balsamhyddan läker 2 liv per
sekund (Örtstugan 3). I övrigt är de två som björnarnas. På knappen för
Verktyg står klanens egen arbetare: "+20 % fart, Strövare".

Meddelandet när platsen är full
nämner klanens egen bostad: "Ingen plats – bygg en Lya".

**Örtstugan och Bytesboden** (fas F2, 2026-12-24; användaren godkände
värdena med "Ja på allt, merga och kör F2"; de ligger i
`BUILDING_DEFS.ortstuga` och `bytesbod`) byggs av Samlare.

**Örtstugan** ligger under fliken Försvar. Det är en liten timmerstuga
med skiffertak i lagfärg, skorsten, ljus i fönstren och två örtsängar
med lila blommor och en bikupa på gården.
- **Den läker sidans egna enheter**: varje skadad enhet som står högst 4
  rutor från stugans mitt får tillbaka 3 liv per sekund (2 före fas
  S1), upp till sitt fulla liv. Det gäller Samlare, Ramkrigare och Ramkastare, hur många
  som helst på en gång, och det kostar ingenting.
- **Även under strid.** En Ramkrigare som slåss mot en annan Ramkrigare
  intill stugan står 20,5 s i stället för 13,3 s (54 % längre), en
  Ramkastare 9,7 s i stället för 6,1 s, en Samlare 6,1 s i stället för
  3,7 s. Från 1 liv till 100 tar 33 s. (Före fas S1, med 2 liv per
  sekund: 16,9 s, 8,5 s och 4,9 s, och 49,5 s från 1 till 100. Vid
  tigrarnas Balsamhydda, som läker 2 liv per sekund, står en Glödklo
  9,7 s i stället för 7,3 s mot en Ramkrigare.)
- **Flera stugor läggs inte ihop.** En enhet inom räckhåll för två
  stugor får 3 liv per sekund, inte 6.
- **Den läker inte** byggnader, fiendens enheter eller en enhet som har
  kapitulerat och är på väg till en grotta. En stuga som håller på att
  byggas gör ingenting.
- **Det syns:** en enhet som läks har ett grönt kors (9 px brett, 3 px
  tjockt, med mörk kant) 8 px över sin livstapel, så länge den får liv.
  En markerad egen stuga har en grön ring på marken som visar de 4
  rutorna, och samma ring visas när stugan placeras. Ringen är grön där
  tornets är gul. Markeringspanelen visar "Liv 350/350 · Läker 3 liv/s ·
  Räckvidd 4".

**Bytesboden** ligger under fliken Ekonomi. Det är en timmerbod under
ett snedtak av skiffer med en kappa i lagfärg, och en disk framför med
säckar, lådor, en tunna och en vedtrave.
- **En markerad egen färdig bod har två knappar:** "Byt till mat" (100
  trä, "Ger 50 mat") och "Byt till trä" (100 mat, "Ger 50 trä"). Ett
  tryck byter direkt. Det finns ingen kö, väntetid eller gräns för hur
  många gånger man byter.
- **Har sidan inte 100 av det den betalar med** händer ingenting, och
  siffran för den resursen blinkar rött i resursraden, som för andra
  knappar man inte har råd med.
- **Kursen är fast**, två mot en åt båda håll, och flera bodar ändrar
  den inte. Att byta fram och tillbaka förlorar hälften varje gång.
- Boden lagrar ingenting och är ingen avlämningsplats.

**Datorspelaren bygger ingen av dem** och byter inte. Dess val av
byggnader går efter vad en byggnad kan (träna, ge bostad, ta emot
resurser, ge arbete, skjuta, uppgradera), och ingen av de nya kan något
av det.

**Kastbanan** (infört 2026-11-16 på användarens begäran; den hette
Skyttebana i uppdraget och bytte namn eftersom björnarna kastar och inte
skjuter; värdena ligger i `BUILDING_DEFS.kastbana`) byggs av Samlare och
ligger under fliken Försvar:
- Ett högt skärmtak av skiffer mot en timmervägg, med spjutställ under
  taket. På gården framför står två halmtavlor med en ring i lagfärg, en
  tunna och en planka som märker ut var kastarna står.
- **Den tränar Ramkastare** (45 mat, 25 trä, 20 s) med samma kö som
  Krigshallen, och gör inget annat.
- 130 trä, 30 s byggtid, 500 liv, 2×2 rutor. Den kan lagas som andra
  byggnader.

**Palissaden och porten** (infört 2026-11-16 på användarens begäran;
värdena är förslag som väntar på godkännande och ligger i
`BUILDING_DEFS.palissad`, `BUILDING_DEFS.port` och `CONSTRUCTION_CONFIG`)
byggs av Samlare och ligger under fliken Försvar:
- **En palissad är en rad spetsade pålar**, en del per ruta, med en list
  i lagfärg. Ingen går igenom den, varken egna eller fiender.
- **Den dras ut i en linje.** Med mus: tryck där muren ska börja, dra, och
  släpp där den ska sluta; ett klick ger en enda del. På pekskärm: ett
  tryck där den börjar, ett tryck där den slutar (ett nytt tryck flyttar
  slutet), och ett tryck på linjen bygger. Medan linjen dras visas varje
  del genomskinlig på sin ruta, och under linjens slut står hur många
  delar det blir och vad de kostar ("8 delar · 48 trä").
- **Linjen är tät.** Varje del ligger sida vid sida med nästa, aldrig
  hörn mot hörn: en sned linje blir en trappa. Den blir högst 30 delar.
- **Det som står i vägen byggs runt.** En ruta med ett träd, en klippa,
  vatten, en byggnad eller en enhet får ingen del; den visas röd medan
  linjen dras och kostar inget. Där en del av spelarens egen mur redan
  står hoppas rutan över utan att märkas ut.
- **Priset dras för hela linjen** när den placeras, 6 trä per del. Räcker
  inte träet placeras ingenting, och träsiffran blinkar rött.
- **Samlarna bygger delarna en i taget**, 4 s per del för en Samlare. De
  börjar i den ände som ligger närmast och fortsätter själva med närmaste
  ofärdiga del av muren tills allt står.
- **Delarna ritas ihop:** i en rad längs med raden, och i ett hörn, en
  korsning eller ensam som en fyrkant av pålar som raderna går in i.
- **Porten** står på en ruta. **Spelarens egna enheter går igenom den,
  fiendens gör det inte**, och det gäller också medan den byggs. Den får
  ställas där en del av spelarens egen palissad står: delen tas bort och
  porten byggs på dess plats (40 trä; inget fås tillbaka för delen). Den
  vänder sig efter muren den står i.
- **Murar skyddar inte mot det som flyger:** pilar och spjut går över.
- Delar och portar kan **lagas** som andra byggnader (3 respektive 20 trä
  för en full lagning), ryker och brinner när de är skadade, och **rivs
  av fienden** som andra byggnader. Spelaren kan inte riva sina egna.

**Enheter och murar** (regler som följer av palissaden):
- **En mur som byggs tvärs över en enhets väg** leder om den: den får en
  ny väg till samma mål, runt muren. En del kan inte placeras på en ruta
  där en enhet står, så ingen enhet hamnar i muren.
- **En mur som stänger vägen helt:** enheten går så nära målet den kan
  och stannar där. Det gäller också en flyttorder till en plats som redan
  är avstängd. (Förut stod en enhet kvar där den var när målet inte gick
  att nå.)
- **En mur eller port som faller**, och en port som sätts in i en mur:
  enheter på väg tar den nya vägen om den är kortare.
- Enheter som redan har stannat vid en mur minns inte vart de skulle. De
  får en ny order när vägen är öppen.

Byggregler:
- Spelaren väljer byggnad i kommandopanelen och placerar en "spökbild" på
  kartan: byggnadens bild, halvgenomskinlig, på sitt fotavtryck. Där den
  får stå är fotavtrycket grönt. Där den inte får stå är bild och
  fotavtryck **röda**, och under fotavtrycket står en kort förklaring:
  "Platsen är upptagen", "Outforskad mark", "Måste stå intill vatten"
  eller "Ingen fiskeplats här". För en Fiskehytta som får stå visas i stället antalet
  fiskeplatser ("3 fiskeplatser") och en ring på varje plats. Giltigt =
  alla rutor gångbara, utforskade och fria från
  enheter/byggnader/resurser.
- Kostnaden dras när bygget placeras. Bygget börjar på 10 % av sitt liv och växer
  medan arbetare bygger. Fler arbetare bygger snabbare (varje extra arbetare
  ger +50 % av en arbetares takt).
- En ofärdig byggnad har ingen funktion.
- Produktionskö: högst 5 enheter per byggnad. Kostnaden dras när enheten
  köas och återbetalas om den avbryts.
- Nya enheter dyker upp på närmaste lediga ruta intill byggnaden.
- Byggnader anfaller inte, utom Vakttornet.

**Lagning** (infört 2026-11-15 på användarens begäran; värdena är förslag
som väntar på godkännande och ligger i `src/data/repair.ts`):
- **Vem:** Samlare lagar egna färdiga byggnader som har förlorat liv. Ett
  bygge under uppförande byggs, det lagas inte.
- **Order:** högerklick (eller tryck) på den skadade byggnaden med Samlare
  markerade, eller knappen "Laga" sist i Samlarens meny. Knappen skickar
  de markerade till den skadade byggnad som ligger närmast och visar vad
  det kostar och vilken byggnad det gäller ("ca 75 trä", "Storide, 50 %
  liv"). Är inget skadat är knappen nedtonad med texten "Inget är skadat".
- **Markören** blir en hammare över en skadad egen byggnad när Samlare är
  markerade, alltså precis när ett högerklick skulle ge en lagning.
- **Kostnad:** trä, i proportion till det liv som lagas. En full lagning,
  från inget liv till allt, kostar **halva byggnadens pris**: Visthus 40,
  Krigshall 75, Ide 15, Odling 30, Fiskehytta 50. Storidet har inget pris
  och räknas som 300 trä: 150 för en full lagning. Träet dras ett i taget
  medan arbetet pågår, inte i förskott. Det ger 7–20 liv per trä.
- **Slut på trä:** arbetet står still, Samlarna står kvar med hammaren
  nere, och meddelandet "Slut på trä – lagningen väntar" visas i 2,5 s
  medan träsiffran är röd. När trä kommer in fortsätter de utan ny order.
- **Takt:** en Samlare lagar **6 liv per sekund**. Det är långsammare än
  att bygga nytt, där en Samlare ger 9–18 liv per sekund. Varje
  ytterligare Samlare ger 60 % av vad den förra gav: två gör 1,6 Samlares
  arbete, tre 1,96, och hur många de än är blir det aldrig 2,5.
- **Platser:** varje Samlare tar en egen ledig ruta intill byggnaden (också
  i hörnen), den närmaste den kan gå till. De som inte får plats fortsätter
  med det de gjorde.
- **Avbrott:** en ny order avbryter lagningen. Det liv som har lagats
  finns kvar och inget betalas tillbaka. Lagningen kan tas upp igen av
  vem som helst och kostar då bara det som återstår.
- **Efteråt** blir Samlarna sysslolösa. Lagade de en Odling eller en
  Fiskehytta börjar de arbeta där.
- **Skadan syns:** under 50 % liv ryker byggnaden, under 25 % brinner den
  också. Se avsnitt 11.

## 9. Karta och krigsdimma

- Fast storlek: 64×64 rutor, isometrisk (romb), ruta 64×32 px.
- Terräng: gräs (gångbar), träd (blockerar, resurs), bärsnår (blockerar,
  resurs), klippa och vatten (blockerar).
- Kartan genereras från ett frö (`?seed=N`) och är punktspeglad kring mitten
  så att båda sidor får likvärdiga förutsättningar. Utan `seed` lottas
  fröet, så varje match spelas på en ny karta (sedan 2026-12-24; i MVP:n
  var det ett fast standardfrö, så alla spelade samma karta). Se "Banor"
  nedan.
- Spelaren börjar i ena hörnet, AI:n i det motsatta. Varje startplats har
  1 Storide, 3 Samlare, bärsnår och skog inom 8 rutor.
- **Rättvis start (beslutat av användaren 2026-11-14):** båda sidor har
  likvärdig tillgång till vatten, trä och bär, för alla frön. Varje
  startplats har därför en egen damm 7–11 rutor bort, med plats för en
  Fiskehytta med alla tre fiskeplatserna inom 13 rutor från Storidet.
  Marken närmast dammen hålls fri från skog, klippor och grottor. Eftersom
  kartan är punktspeglad har motståndaren exakt samma sak på samma
  avstånd. Ett test prövar det över 40 frön.
- Varje sida har 2 grottor på sin halva av kartan (avsnitt 15).
- **Krigsdimma, tre lägen per ruta:**
  - *Outforskad:* helt svart.
  - *Utforskad:* terrängen syns nedtonad (50 % mörkare). Fiendens enheter
    och byggnader syns inte.
  - *Synlig:* inom synfältet för någon egen enhet/byggnad. Allt syns.
- Synfält räknas som cirkulärt avstånd i rutor. Terräng skymmer inte sikten.

### Banor (fas B1, 2026-12-24)

Spelaren väljer bana på startskärmen. En bana är en trakt i Klomark och
ett slags karta: samma frö ger olika kartor på olika banor. Alla banor är
64×64 rutor, punktspeglade och rättvisa på samma sätt (avsnittet ovan),
och har samma start: Storide, tre Samlare, 14 träd, 6 bärsnår och en damm
inom räckhåll. Det som skiljer är vad som växer och ligger på resten av
kartan. Värdena ligger i `src/data/maps.ts` och anges per karthalva.

| Bana | Skogar | Bärfält | Klippor | Sjöar | På startskärmen |
|---|---|---|---|---|---|
| **Granheden** (förvald, MVP:ns karta) | 12 om 12–30 träd | 4 om 3–6 | 5 om 3–8 | 2 om 8–20 rutor | "skog och sjöar" |
| **Vindstäppen** | 8 om 10–18 | 5 om 3–6 | 3 om 3–6 | 1 om 8–14 | "öppet, ont om trä" |
| **Bärnstensdjungeln** | 18 om 20–40 | 6 om 3–6 | 2 om 3–6 | 1 om 8–14 | "tät skog, smala stigar" |
| **Dimsjöarna** | 8 om 10–20 | 3 om 3–6 | 3 om 3–6 | 7 om 30–55 | "sjöar och smala näs" |

Vad det ger, mätt över 40 frön per bana (minst–median–störst, hela
kartan; kartan har 4 096 rutor):

| Bana | Träd | Vatten | Bärsnår | Öppen mark | Gångväg mellan baserna, rutor |
|---|---|---|---|---|---|
| Granheden | 466–548–614 | 50–70–96 | 38–48–54 | 3 322–3 376–3 456 | 53–61–67 |
| Vindstäppen | 226–248–290 | 34–38–46 | 46–58–70 | 3 674–3 722–3 752 | 53–55–63 |
| Bärnstensdjungeln | 970–1 106–1 188 | 34–40–46 | 52–64–76 | 2 764–2 870–3 004 | 53–66–121 |
| Dimsjöarna | 228–264–308 | 542–616–684 | 28–38–48 | 3 076–3 156–3 218 | 53–65–85 |

- **Vindstäppen** har knappt hälften så mycket trä som Granheden, i små
  dungar långt isär. Trä får hämtas allt längre bort, och det finns
  nästan inget att gömma sig bakom eller mura mellan.
- **Bärnstensdjungeln** har dubbelt så mycket trä. Skogen täcker en dryg
  fjärdedel av kartan, och vägen mellan baserna går i krokar: på ett frö
  av fyrtio är den 121 rutor mot fågelvägens 53.
- **Dimsjöarna** har nio gånger så mycket vatten som Granheden, 15 % av
  kartan. Vägarna går över näs, och det finns strand att fiska från på
  många håll.

**Ny karta varje match.** Fröet lottas mellan 1 och 99 999 varje gång en
match börjar, också efter "Spela igen". Slutskärmen visar banan och
kartans nummer ("Vindstäppen · karta 48213") och har knappen **"Samma
karta"**, som spelar om just den kartan. En karta kan också öppnas med
adressen: `?map=vindstappen&seed=48213`. Banans namn i adressen är
`granheden`, `vindstappen`, `barnstensdjungeln` eller `dimsjoarna`.

**Valet minns.** Den valda banan gäller, som svårighetsgraden, efter
"Spela igen" och så länge fliken är öppen.

**Datorspelaren spelar likadant på alla banor.** Den har inget eget sätt
att spela en bana, men klarar alla fyra: två datorspelare på Medel avgör
en match på 11–27 minuter på varje bana (tolv frön per bana, arton på
Vindstäppen), Medel slår Nybörjare i 12 matcher av 12 och Proffs slår
Medel i 11 av 12 på de tre nya banorna.

**Träd växer inte tillbaka**, på någon bana. Efter 45 minuter mot en
motståndare som bara försvarar sig finns 360 träd kvar på Granheden,
800–900 i Bärnstensdjungeln, och 60–100 på Vindstäppen och
Dimsjöarna. En match som pågår en dryg timme på någon av de två sista
kan ta slut på träet, och sedan går inga soldater att träna.

Alla banor ritas med samma träd, klippor och gräs. Egna bilder per bana
kommer senare (planens fas B2).

## 10. AI-motståndare (MVP)

En enkel, regelstyrd motståndare som spelar med samma regler och kostnader
som spelaren (inget fusk med resurser):

1. Tränar Samlare upp till 10 och fördelar dem på mat och trä: 4 på trä
   och 6 på mat. (Det här avsnittet beskriver nivån Medel. De andra
   nivåerna och hur den växer under matchen står under Svårighetsgrader
   nedan.) (Till och med 2026-11-15 var det 8, med 3 på trä. Med
   Ramkastarnas pris i trä ovanpå Kastbana, torn och Smedja räckte det
   inte: på de flesta kartor blev någon sida utan en av byggnaderna.)
2. Bygger ett Ide när den har högst 3 lediga platser kvar (enheter i kö
   inräknade), så att träningen inte behöver vänta på en bostad. Bostäder
   går före allt annat byggande.
3. Bygger en Krigshall när den har råd, och ett Visthus vid skogen.
4. Bygger Odlingar **innan bären tar slut**: när bärsnåren inom 14 rutor
   från Storidet har mindre än 600 mat kvar bygger den Odlingar för så
   stor andel av sina mat-Samlare som bären har sjunkit under 600 (alla
   när bären är slut), och ställer en ledig Samlare på varje. (Till och
   med 2026-11-16: en Odling för varje 150 mat som fattades, högst 5.)
   Lediga Samlare tar i första hand bär nära basen, sedan en ledig Odling
   och först därefter bär längre bort. Värdena ligger i `AI_CONFIG.fields`.
   **Har den vatten inom räckhåll** (en plats vid vatten högst 18 rutor
   från Storidet, som dess Samlare kan gå till och som ger alla tre
   fiskeplatser) bygger den först en Fiskehytta, högst en, och räknar
   den som tre Odlingar. Samlare som plockar bär långt från basen flyttas
   till en ledig fiskeplats eller Odling. Värdena ligger i
   `AI_CONFIG.fishing`.
   **Lagar** när basen är i fred: finns ingen fiende inom 12 rutor från
   Storidet lagar den sina färdiga byggnader som har under 90 % liv, den
   värst skadade först och en i taget, med 2 Samlare, tills byggnaden är
   hel. Den börjar inte med mindre än 20 trä. Kommer en fiende nära, eller
   tar träet slut, går Samlarna tillbaka till att samla. Värdena ligger i
   `AI_CONFIG.repair`.
   **Bygger ett Vakttorn** när den har en Krigshall och minst 150 trä i
   lager: 6 rutor från Storidets mitt, på sidan mot fienden. Högst ett
   torn per match; ett torn som faller ersätts inte. Värdena ligger i
   `AI_CONFIG.towers`.
   **Bygger en Smedja** när den har en Krigshall och minst 200 trä i
   lager, och **forskar när den har råd**: Vapen, Rustning, Verktyg, den
   första nivån av varje före den andra av någon, en åt gången. Har den
   6 Ramkrigare eller fler tränar den inga nya förrän nästa uppgradering
   är betald; annars äter soldaterna upp maten först varje gång. Värdena
   ligger i `AI_CONFIG.research`.
   **Bygger en Kastbana**, en, när den har en färdig Krigshall och ett
   Visthus, så snart den har råd. Där tränar den **en Ramkastare på två
   Ramkrigare**, aldrig fler, så att en våg har någon som går först.
   Värdena ligger i `AI_CONFIG.throwers`.
5. Tränar Ramkrigare kontinuerligt, och Ramkastare efter sin andel. Båda
   slagen räknas mot taket på 20 soldater, som höjs när den växer.
6. Skickar anfallsvågor mot spelarens Storide. Vågornas storlek och tidpunkt
   ligger i en datafil (t.ex. våg 1: 4 krigare tidigast vid 4 min, därefter
   större vågor).
   **Stänger en mur vägen** för en soldat i en våg, så att den inte kan
   ta sig fram till det den ska anfalla, anfaller den i stället den del av
   fiendens mur eller port som står först i dess väg, och går vidare när
   vägen är öppen. Datorspelaren bygger inga murar själv.
   Krigare i en våg **river först ett torn som når dem**: står en krigare
   inom ett fientligt torns räckvidd anfaller den tornet innan den går
   vidare mot Storidet. Fientliga krigare i närheten går fortfarande före.
   **Ramkastare i en våg vänder sig mot ett torn tidigare:** när tornet
   är inom 9 rutor (deras räckvidd 7 och 2 till), alltså innan de har
   gått in i tornets räckvidd. De river det utifrån och går sedan vidare.
7. Hemmavarande krigare försvarar basen om den anfalls.

Förenkling: AI:n känner till spelarens startposition och påverkas inte av
krigsdimman.

### Svårighetsgrader (2026-11-16)

Spelaren väljer på startskärmen hur datorspelaren spelar: **Nybörjare**,
**Medel** eller **Proffs**. Medel är förvalt, och är datorspelaren som den
var innan nivåerna fanns, med rättningarna nedan. Valet gäller också efter
"Spela igen" och så länge fliken är öppen.

**Ingen nivå fuskar.** Alla tre börjar med samma lager och samma tre
Samlare som spelaren, betalar samma priser och följer samma regler.
Nivåerna skiljer sig i hur många Samlare de håller, hur stor armé, och när
och hur hårt de anfaller. Värdena ligger i `AI_LEVELS` i `src/data/ai.ts`
och är godkända av användaren (2026-11-16).

| | Nybörjare | Medel | Proffs |
|---|---|---|---|
| Samlare från början | 7 | 10 | 14 |
| Soldater som mest, från början | 10 | 20 | 24 |
| Första vågen | 3 soldater, 6–8 min | 4 soldater, 4–5,5 min | 5 soldater, 3,5–5 min |
| Andra vågen | 4, 10–12 min | 6, 7–8,5 min | 8, 6–7,5 min |
| Tredje vågen | 5, 14–16 min | 8, 10–11,5 min | 11, 8,5–10 min |
| Därefter | var 3:e minut, 6 soldater och 1 fler varje gång, högst 12 | varannan minut, 10 soldater och 2 fler varje gång, högst 30 | var 100:e sekund, 14 soldater och 3 fler varje gång, högst 45 |
| Växer | efter 15 min: 10 Samlare, 14 soldater | efter 10 min: 16 Samlare, 30 soldater, 2 Krigshallar. Efter 20 min: 22 och 40. Efter 30 min: 28 och 50, 3 Krigshallar | efter 7 min: 20 Samlare, 36 soldater, 2 Krigshallar. Efter 14 min: 28 och 50, 3 Krigshallar. Efter 25 min: 34 och 70, 4 Krigshallar |
| Ramkastare | 1 på 3 Ramkrigare | 1 på 2 | 1 på 2 |
| Vakttorn | 1 | 1 | 2 |

En våg som inte är fulltalig när dess senaste tid kommer går med dem som
finns. Vågornas storlek i tabellen är alltså det mesta den skickar, inte
det den alltid har.

**Mätt** (matcher utan webbläsare, dator mot dator): Medel vinner 8 av 8
mot Nybörjare, och Proffs vinner 7 av 8 mot Medel. Hur nivåerna är
mot en människa är inte mätt.

### Att datorspelaren inte mattas av (2026-11-16)

Användaren rapporterade att datorspelaren var lagom i början, men att det
sedan bara blev lättare och att den till slut inte anföll alls. Mätt mot
en sida som bara försvarar sig krympte vågorna till 4–8 soldater, medan
datorspelarens oanvända trä växte till 3 800 på 45 minuter och dess mat
stod på noll. Fyra saker är ändrade, på alla nivåer:

- **En plats för varje Samlare på mat.** När bären nära basen sinar vill
  den ha platser på Odlingar och i Fiskehyttan för så stor andel av sina
  mat-Samlare som bären har sjunkit under 600: alla när bären är slut.
  Förut blev det högst fyra platser, så att två av sex mat-Samlare
  hamnade på trä.
- **Trä som inte används flyttar Samlare till mat.** Med 400 trä eller mer
  i lager håller den bara 20 % av Samlarna på trä i stället för 40 %, och
  bygger Odlingar åt de andra. Vid 150 trä eller mindre går den tillbaka.
  Däremellan står de kvar där de är. Värdena ligger i `AI_CONFIG.surplus`.
- **Den växer.** Efter bestämda tider tränar den fler Samlare, får ha
  fler soldater och bygger fler Krigshallar (tabellen ovan,
  `AI_CONFIG.growth`). En Krigshall tränar en soldat var 18:e sekund; med
  bara en blev det aldrig fler än tio till en våg, hur mycket mat den än
  hade.
- **Vågorna växer.** Efter de tre uppräknade vågorna är varje våg större
  än den förra (`AI_CONFIG.repeat.grow`), i stället för alltid 10.
- Den letar också byggplats längre bort, 22 rutor i stället för 14, och
  tar den närmaste som finns. Med tjugo Odlingar och femton Iden var
  marken närmast basen full.

**Mätt** mot en sida som bygger upp sig som Medel men aldrig anfaller:
Medels vågor var 4, 6, 8, 8, 7, 8, 11, 9, 16, 15, 18, 17, 14, 18 och 20
soldater under de första 36 minuterna (frö 1), där de förut var 4–8 från
den fjärde vågen. På frö 2 vann Medel efter 20 minuter. Nybörjares vågor
var 3, 4, 5, 6, 7, 8, 9 och 10 på 30 minuter, utan att den vann. Proffs
vann efter 14 och 21 minuter. De första tio
minuterna är som förut: vågorna 4, 6 och 8 vid samma tider.

### Uttryckliga förenklingar i MVP:n
- **Ändrat 2026-11-13 på användarens begäran:** enheter har en
  kollisionsradie och håller avstånd till varandra, se avsnitt 7. Den
  ursprungliga förenklingen löd:
- ~~Enheter kolliderar inte med varandra. De kan stå på samma ruta, men sprids
  ut till närliggande lediga rutor när de stannar.~~
- Ingen formation: en grupp som flyttas går till rutor runt målpunkten.
  (Ändrat 2026-11-13: gruppen ställer sig på varannan ruta, så att det är
  luft mellan enheterna.)
- Terräng påverkar varken sikt eller fart.

## 11. Spelkänsla (konkreta mål)

| Händelse | Återkoppling |
|---|---|
| Enhet markeras | Grön ellips under enheten, syns samma bildruta som klicket |
| Dragruta | Grön kontur 1 px med 20 % fyllning, följer pekaren utan fördröjning |
| Flytt-/attackorder | Ring vid målet (grön = flytta, röd = attack) som krymper och tonas bort på 400 ms |
| Träff | Målet blinkar vitt i 80 ms; anfallaren gör ett utfall på 4 px mot målet under 100 ms |
| Skadad enhet/byggnad | Livstapel visas ovanför (grön > 50 %, gul > 25 %, röd annars) |
| Enhet kapitulerar | En vit flagga visas på enheten medan den går till grottan |
| Enhet går in i en grotta, eller försvinner för att grottorna är fulla | Tonas bort på 300 ms |
| Färdig byggnad under 50 % liv | Rök: en pelare per ruta av byggnadens sida (2 eller 3), med 3 puffar var. En puff stiger 44 px på 2,2 s, växer från 70 % till 150 % av sin storlek och tunnas ut till ingenting |
| Färdig byggnad under 25 % liv | Eld under varje rökpelare: fyra bilder som växlar var 110:e ms, ritade i 130 % storlek |
| Lagning | Samlarna slår med hammaren (samma slag som vid bygge); livstapeln växer; ring vid byggnaden när ordern ges |
| Lagning möjlig | Muspekaren blir en hammare över byggnaden; knappen "Laga" är tänd och visar kostnaden |
| Slut på trä under lagning | "Slut på trä – lagningen väntar" i 2,5 s, träsiffran röd lika länge, Samlarna står still |
| Torn skjuter | En pil med fjädrar i lagfärg lämnar tornets plattform (72 px över marken), flyger i en båge som är 4 px högre per ruta den ska flyga, pekar åt det håll den flyger, och landar i brösthöjd (14 px) på målet |
| Pil träffar | Målet blinkar vitt i 80 ms; en splitterstjärna visas på målet i 220 ms medan den växer från 70 % till 160 % och tonas bort |
| Ramkastare kastar | Kastet är 12 bilder på 1,4 s och börjar när spjutet lämnar handen: armen sträcks ut, handen är tom i 5 bilder (0,58 s), tar ett nytt spjut ur kogret över axeln, och lyfter det vågrätt vid huvudet med den fria armen pekande mot målet |
| Spjut i luften | Ett spjut med bindning i lagfärg lämnar kastarens hand (34 px över marken), flyger i samma båge som tornets pil och landar i brösthöjd på en enhet eller halvvägs upp på en byggnads vägg |
| Spjut träffar | Som pilen: målet blinkar vitt i 80 ms och en splitterstjärna visas i 220 ms. En byggnad som träffas blinkar på samma sätt |
| Ramkastare slår på nära håll | En stöt med spjutet rakt fram, 8 bilder på 1,8 s; målet blinkar vitt och kastaren gör utfall som andra som slår |
| Torn markerat eller placeras | Gul ring på marken med tornets räckvidd (6 rutor) |
| Smedjan arbetar | Blå stapel, 44×4 px, över byggnaden; en prick efter den för varje uppgradering som väntar |
| Uppgradering klar | "Vapen I är klar" under resursraden i 2,5 s |
| Byggnad förstörs | Skärmen skakar 150 ms med 4 px amplitud om byggnaden är i bild |
| Egen bas anfalls | Texten "Din bas anfalls!" i överkant i 3 s, högst en gång per 10 s |
| Ogiltig byggplats | Spökbilden är röd; klick gör ingenting |
| Palissad dras ut | Varje ruta i linjen blir grön med delens bild i 70 % täckning, eller röd där något står i vägen; under linjens slut står "8 delar · 48 trä". Linjen följer musen utan fördröjning |
| Port placeras på en mur | Rutan är grön och porten visas vänd som muren; delen under tas bort när porten placeras |
| För lite resurser | Resurssiffran som saknas blinkar rött i 300 ms; inget köas |
| Kamera | Tangentpanorering 900 px/s; kantpanorering inom 20 px från skärmkanten; stannar vid kartans kant |
| Orderrespons | En order syns på enheten (den börjar röra sig) inom 100 ms |

Simuleringen går i fast takt, 20 steg per sekund. Renderingen interpolerar
positioner så att rörelsen ser mjuk ut i 60 bilder/s.

## 12. Visuell stil

- **Mål (efter MVP):** heroisk fantasy med handmålad känsla. Upprättgående
  djurkrigare i pansar, tydliga silhuetter per ras, varm och mättad palett.
- **MVP: platshållargrafik.** Rutor som färgade romber, träd som gröna
  trianglar, bärsnår som röda cirklar, Samlare som liten cirkel, Ramkrigare
  som större fyrkant, byggnader som färgade block med en bokstav (S, V, K).
  Lagfärg: spelare blå, fiende röd.
- **Efter MVP:n: miljön ritas med bilder** från figurpipelinen, i samma
  låg-poly-stil som byggnaderna och efter samma skalstandard:
  - Tre sorters träd (två granar, ett lövträd) och tre sorters klippor,
    blandade efter rutans plats så att en skog inte ser upprepad ut.
  - **Källor syns minska.** Ett bärsnår är fullt av bär tills hälften är
    plockad, har sedan få bär, och står kvar som en buske utan bär när
    det är tomt. Ett fällt träd lämnar en stubbe. Det som blir kvar är
    bara bild: enheter går över det, och det går inte att samla från.
  - Vatten med vågstreck och en mjuk övergång mot land i stället för en
    skarp kant: vattnet ljusnar de sista 0,3 rutorna (cirka 9 px) mot
    stranden, sedan en ljus bränning, 0,12 ruta sand (cirka 3 px) och
    sand som tonar ut över ytterligare 0,14 ruta (cirka 4 px) av gräset.
  - **Fiskeplatser** vid en färdig Fiskehytta är märkta på stranden med
    trampad sand och en hink.
  - Grottan är en klippa med mörk öppning och en vimpel i ägarens färg.
  - **Korgen visar vad Samlaren bär:** vedträn, bär, fiskar eller kärvar.
  - Gräset är fortfarande en enfärgad romb med rutnät.
- Speltext på svenska, samlad i en strängfil så att den kan översättas senare.

## 13. Ingår INTE i MVP:n

- Fler raser än björnar, rasunika enheter eller bonusar
- Tidsåldrar, uppgraderingar, forskning
- Distansenheter, belägringsvapen, hjältar/ledare som enheter
- Torn, murar, fler byggnadstyper (Odlingen och Fiskehyttan tillkom
  2026-11-14, se avsnitt 6 och 8; torn, smedja, kastbana, palissad och
  port tillkom 2026-11-15 och 2026-11-16, se avsnitt 8)
- Båtar och allt annat på vatten
- ~~Bostadshus som höjer befolkningstaket (planerat efter MVP, maxtak ca
  250)~~ Infört 2026-11-14 med ett hårt tak på 50, samma dag höjt till
  200, se avsnitt 6 och 8.
- Fler resurser än mat och trä
- Riktig grafik, animationer, ljud och musik
- Minikarta, kontrollgrupper (Ctrl+1 …), patrull/håll position, formationer
- ~~Kollision mellan enheter~~ (tillagt 2026-11-13, se avsnitt 7)
- Rekrytering ur grottor, ledarrang och de 50 extra befolkningsplatserna
  (avsnitt 15)
- Flerspelarläge, spara/ladda, kampanj, flera kartor, kartredigerare
- ~~Svårighetsgrader~~ (tillagt 2026-11-16, se avsnitt 10), AI som spanar
  eller påverkas av krigsdimma
- Zoom, inställningsmeny, översättningar

## 14. Beslut vid godkännandet (2026-11-12)

1. **Pekskärm.** Enkel pekstyrning ingår i MVP:n (panorering i fas 1,
   markering och order i fas 10). Spelet optimeras för mus och tangentbord.
2. **Språk.** Speltext och dokument på svenska, kod och kodkommentarer på
   engelska.
3. **Arbetsnamnet "AnimalPlanet".** Sammanfaller med TV-kanalen Animal
   Planets varumärke. Fungerar som arbetsnamn och reponamn, men bör bytas
   innan spelet sprids offentligt.
4. **Befolkningstak.** Fast tak på 30 i MVP:n. Senare tillkommer bostadshus
   som höjer taket, med ett maxtak på omkring 250. Taket ligger i en datafil
   så att det kan ändras utan kodändring. **Ändrat 2026-11-14:** bostäder
   finns nu, och det hårda taket är 200 per sida (först 50). Se avsnitt 6.
5. **Kartan.** Genererad från frö med ett fast standardfrö. (Sedan
   2026-12-24 lottas fröet, och det finns fyra banor; se avsnitt 9.)

## 15. Kapitulation och grottor

Beslutat 2026-11-12. Spelet ska vara barnvänligt: **inga djur dör i strid.**

### I MVP:n (fas 7)

**Kapitulation**
- När en enhets liv når 0 kapitulerar den. Den slutar med det den gjorde,
  får en vit flagga och går i sin vanliga fart till närmaste egna grotta
  som har en ledig plats. Framme vid grottan går den in och är borta från
  kartan.
- En kapitulerad enhet kan inte anfallas, inte ges order och inte markeras
  med dragruta. Fiender bryr sig inte om den.
- Den räknas inte längre i befolkningen, så en ersättare kan tränas direkt.
- Platsen i grottan reserveras i samma stund som enheten kapitulerar, så
  att flera som kapitulerar samtidigt inte kan överfylla en grotta.
- Har ingen av sidans grottor en ledig plats, eller går ingen av dem att
  nå, försvinner enheten direkt. Den kan då aldrig rekryteras.

**Grottor**
- Varje **sida** har egna grottor. I MVP:n är båda sidor björnar, och med
  delade grottor skulle rekrytering ge tillbaka även fiendens djur. När fler
  raser finns blir det i praktiken en uppsättning grottor per ras.
- 2 grottor per sida, 12 platser i varje, alltså 24 platser per sida.
- Kartgenereringen placerar grottorna på sidans halva av kartan, speglade
  mellan sidorna och nåbara från startplatsen.
- En grotta upptar en ruta och går inte att gå igenom. Den kan inte
  anfallas, och ingenting får byggas på den eller på rutorna runt den.
- Grottan minns vilka slags djur som finns i den, inför rekryteringen.

**Byggnader** rasar som förut när deras liv tar slut, och vinstvillkoret är
oförändrat: förstör fiendens Storide.

**Ordval:** gränssnittet säger "Liv", inte "HP".

### Efter MVP:n

- Den som har kommit långt i spelet och räknas som en **stor/mäktig ledare**
  kan rekrytera tillbaka djur ur sina egna grottor.
- Rekrytering ger högst **50 extra i befolkning**, räknat separat från den
  vanliga befolkningen.

Öppet tills rekryteringen ska byggas:
1. Vad som räknas som en stor/mäktig ledare. Det behöver en mätbar
   definition, t.ex. en viss tidsålder. MVP:n har ingen sådan mätare.
2. Om rekrytering kostar något, hur lång tid den tar och var djuret dyker
   upp.
3. Om ett återrekryterat djur som kapitulerar igen får gå tillbaka till en
   grotta.
