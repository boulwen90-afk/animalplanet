# AnimalPlanet – arkitektur

Beskriver hur koden **faktiskt** är uppbyggd. Uppdateras efter varje
avslutad fas. Planerad arkitektur står i `tech-stack.md`; det här dokumentet
beskriver bara det som finns i repot.

Senast uppdaterad: storleksstandard, kollisionsradie och gång i takt med farten (efter MVP:n).

## Översikt

Tre lager, med beroenden bara nedåt i listan:

1. `src/render/` och `src/testing/` – Phaser, inmatning, testgränssnitt.
2. `src/sim/` – ren TypeScript utan Phaser, DOM eller `window`.
3. `src/data/` – typade konstanter (spelsiffror).

ESLint stoppar import av Phaser, `render/` och `testing/` i `src/sim/`, liksom
`window`, `document`, `Math.random` och `Date.now` där.

Efter fas 7 går en hel match att spela: enheter och byggnader, vägsökning,
förflyttning, resursinsamling, produktion, byggande, strid, kapitulation
till grottor samt vinst och förlust. Gränssnittet har markering, paneler,
resursrad, byggplacering, varningstext och slutskärm. Krigsdimman döljer
det spelaren inte ser, och motståndaren spelas av en regelstyrd AI. Efter
fas 10 börjar spelet bakom en startskärm och går att spela med pekskärm.

Allt som ändrar spelet går via `applyCommand`. Markeringen (vilka enheter
som är valda) är gränssnittstillstånd och ligger i `render/`, inte i
`GameState`.

## Filer och ansvar

| Fil | Ansvar | Fas |
|---|---|---|
| `index.html` | Sida med `#game`-behållare i helskärm | 1 |
| `src/main.ts` | Läser URL-parametrarna, avgör om startskärmen ska visas, väljer frö, bana och klaner (`chooseSeed`, `chooseMap`, `chooseRace`) och startar Phaser med `GameScene` och `UiScene` | 1, 2, 10, B1, R1a |
| `src/data/map.ts` | `MAP_CONFIG` (kartstorlek, rutstorlek), `MAP_GEN_CONFIG` (kartgenerering, standardfrö, grottornas placering) och `CAVE_CONFIG` (platser per grotta, byggförbud) | 1, 2, 7 |
| `src/data/maps.ts` | Banorna: `MAP_NAMES`, `MAPS` (en uppsättning värden för kartgeneratorn per bana), `DEFAULT_MAP`, `toMapName` och `MAP_CHOICE` (största frö som lottas) | B1 |
| `src/data/camera.ts` | `CAMERA_CONFIG`: panoreringsfart, kantmarginal, längsta bildrutetid | 1 |
| `src/data/sim.ts` | `SIM_CONFIG`: steg per sekund, flest steg per bildruta. `TICK_MS` | 2 |
| `src/data/terrain.ts` | `TERRAIN_DEFS`: terrängtyper, om de är gångbara och vilken resurs de ger. Typen `Terrain` | 2, 4 |
| `src/data/resources.ts` | `RESOURCE_DEFS` (mängd per källa), `GATHER_CONFIG` (sökradie). Typerna `ResourceType` och `Cost` | 4, 6 |
| `src/data/types.ts` | Namnen på enhets- och byggnadstyper (`UnitType`, `BuildingType`) | 6 |
| `src/data/units.ts` | `UNIT_DEFS`: enhetstyper (kostnad, träningstid, liv, fart, bärförmåga, insamlingstakt, vad de kan bygga, skada, rustning, slagtakt, upptäcktsradie). `COMBAT_CONFIG` | 3, 4, 5, 6, 7 |
| `src/data/buildings.ts` | `BUILDING_DEFS`: byggnadstyper (vad de tränar, HP, storlek, avlämningsplats, kostnad, byggtid). `CONSTRUCTION_CONFIG` (start-HP, extra arbetares takt) | 3, 4, 5, 6 |
| `src/data/production.ts` | `PRODUCTION_CONFIG`: längsta produktionskö | 5 |
| `src/data/setup.ts` | `StartDef` (vad en sida börjar med) och `START_CONFIG`: björnarnas startbyggnad, startenheter och startresurser. Spelet läser starten via rasen i `races.ts` | 3, 4, R0 |
| `src/data/races.ts` | Raserna: `RACE_NAMES`, `RACES` (enheter, byggnader och start per ras), `DEFAULT_RACE`, `unitTypesOf` och `buildingTypesOf` (typerna i en match, givet sidornas raser) och `toRaceName` | R0 |
| `src/data/races.test.ts` | Att varje ras hänger ihop: starten är dess egen, dess enheter bygger bara dess byggnader och dess byggnader tränar bara dess enheter, allt den räknar upp går att få, och varje typ hör till en ras | R0 |
| `src/data/ai.ts` | `AI_CONFIG` (nivån Medel): beslutstakt, antal arbetare, andel på trä, flest soldater, tillväxt, försvarsradie, anfallsvågor. `AI_LEVELS`: de tre svårighetsgraderna. `Difficulty`, `DIFFICULTIES`, `DEFAULT_DIFFICULTY` | 9 |
| `src/data/ui.ts` | `UI_CONFIG`: dragtröskel, orderring, blinktid vid nekad order, träffblink, utfall, bortoning, skärmskakning, varningstid, pekstyrningens tröskel, hålltid och ring | 3, 5, 7, 10 |
| `src/data/strings.ts` | `STRINGS`: all speltext | 3 |
| `src/sim/state.ts` | Typerna `GameState`, `PlayerState`, `Unit`, `UnitTask`, `Building`, `Entity`, `PlayerId`, `SimEvent` | 2, 3, 4, 7 |
| `src/sim/game.ts` | `createGame(seed)`: skapar ett nytt speltillstånd med karta och, per sida, dess ras och rasens start (huvudbyggnad, enheter, resurser) | 2, 3, R0 |
| `src/sim/races.ts` | `raceOf(state, sida)`: sidans ras. `isMainBuilding(state, byggnad)`: om byggnaden är den som dess sida förlorar med | R0 |
| `src/sim/races.test.ts` | Rasbegreppet prövat med två påhittade raser: start per sida, vinstregeln, datorspelarens urval, stressenheterna, och att rasen ingår i kontrollsumman | R0 |
| `src/sim/tick.ts` | `tick(state)` och `advance(state, steps)` | 2, 3 |
| `src/sim/entities.ts` | Skapa och slå upp enheter och byggnader, byggnaders rutor och mittpunkt | 3 |
| `src/sim/commands.ts` | Typerna `Command` och `CommandResult`, och `applyCommand` | 3, 4, 5 |
| `src/sim/economy.ts` | Kostnader: vad som saknas, betala, återbetala | 5 |
| `src/sim/systems/production.ts` | `produceUnits` (träning), `queueUnit`, `cancelQueuedUnit` | 5 |
| `src/sim/systems/construction.ts` | `constructBuildings` (byggande), `canPlaceBuilding`, `placeBuilding`, `assistConstruction`; för murar `planLine`, `placeLine`, `lineCost` | 6, 7 |
| `src/data/upgrades.ts` | `UPGRADE_DEFS`: uppgraderingarna för enheter (vad de ändrar, för vilka, och varje nivås pris, tid och tillägg) och för byggnader (vilka, utseendet de ger, och varje nivås pris, tid, liv, rustning, skada och räckvidd) | Efter MVP, F1 |
| `src/sim/upgrades.ts` | En enhets värden med sidans uppgraderingar (`unitDamage`, `unitArmor`, `gatherSpeed`) och en byggnads (`fortification`, `buildingMaxHp`, `buildingArmor`, `attackOf`, `buildingAttack`); `refitBuildings` bygger om en sidas byggnader när en uppgradering blir klar | Efter MVP, F1 |
| `src/sim/systems/research.ts` | Forskningskön: `queueResearch`, `cancelResearch`, `researchUpgrades` | Efter MVP |
| `src/sim/systems/healing.ts` | Byggnader som läker: `healUnits` (steget), `healingOf` (liv per sekund en enhet får just nu), `canBeHealed`, `pointsThisStep` | F2 |
| `src/sim/systems/trading.ts` | `trade`: byter en resurs mot en annan vid en byggnad som byter | F2 |
| `src/sim/systems/shooting.ts` | Byggnader som skjuter, och allt som flyger: `shootFromBuildings`, `flyProjectiles`, `shootingTarget`, `shotDamage` | Efter MVP |
| `src/sim/systems/projectiles.ts` | `launchProjectile`: lägger en projektil i luften, från ett torn eller en kastare | Efter MVP |
| `src/sim/map/line.ts` | `lineTiles`: rutorna i en linje mellan två rutor, sida vid sida, för murar | Efter MVP |
| `src/sim/pathfinding/reroute.ts` | Omledning när marken ändras: `rerouteBlockedUnits` (något står i vägen), `rerouteForOpening` (något i vägen är borta) | Efter MVP |
| `src/sim/systems/breach.ts` | Att komma åt det som står bakom en mur: `canGetToAttack`, `wallInTheWay` | Efter MVP |
| `src/render/effects/projectiles.ts` | En projektils bana på skärmen, träffens utseende och räckviddsringens mått, som rena funktioner | Efter MVP |
| `src/render/views/ProjectileView.ts` | Ritar pilar och spjut i luften och splitterstjärnan där de landar | Efter MVP |
| `src/sim/systems/repair.ts` | Lagning: `orderRepair`, `repairBuildings`, kostnad och takt, lediga platser runt en byggnad | Efter MVP |
| `src/data/repair.ts` | `REPAIR_CONFIG`: kostnadsandel, liv per sekund och avtagande effekt | Efter MVP |
| `src/render/effects/damage.ts` | Skadans utseende som rena funktioner: skadenivå, var det ryker och brinner, hur en puff och en eld ser ut vid en tidpunkt | Efter MVP |
| `src/render/views/DamageView.ts` | Ritar rök och eld på skadade byggnader | Efter MVP |
| `src/sim/systems/combat.ts` | `resolveCombat` (upptäcka, förfölja, slå), `orderAttack`, skadeformeln, raserade byggnader och vinnare | 7 |
| `src/sim/systems/surrender.ts` | `surrender` (kapitulation och val av grotta) och `resolveSurrenders` (gå in i grottan) | 7 |
| `src/sim/systems/separation.ts` | `separateUnits` (knuffar isär enheter som är för nära) och `settleUnits` (flyttar sysslolösa enheter från upptagna rutor) | Efter MVP |
| `src/sim/systems/visibility.ts` | `updateVisibility` (synfält per sida) och frågor om vad en sida ser. Bakhållet: `hideUnits`, `exposeUnit`, `isInCover`, `isHiddenFrom` | 8, 9, R2 |
| `src/sim/ai/ai.ts` | `runAi`: datormotståndarens beslut, en gång per sekund | 9 |
| `src/sim/pathfinding/approach.ts` | `approachPath`: väg till en ruta intill ett mål, spridd mellan flera enheter | 7 |
| `src/sim/resources.ts` | Resurskällor på kartan: slå upp, ta från, startmängder | 4 |
| `src/sim/systems/gathering.ts` | `gatherResources` (insamlingsloopen) och `startGathering` | 4 |
| `src/sim/systems/movement.ts` | `moveUnits`: flyttar enheter längs deras väg | 3 |
| `src/sim/pathfinding/astar.ts` | `findPath` (A*), `pathTowards`, `pathCost`, `nearestReachable`, `reachableTiles` (med rutnätets regioner), `canStep`, typen `PathGrid` | 3, 4, P |
| `src/sim/pathfinding/passability.ts` | `buildPathGrid` (gångbara rutor just nu, för en sida), `PathGrids` (ett rutnät per sida), `buildBreachGrid` och `nearestFreeTiles` | 3 |
| `src/sim/testUtils.ts` | Små kartor från teckenrader, för enhetstester | 3 |
| `src/sim/clock.ts` | Fast tidssteg: gör om bildrutetid till ett helt antal steg. `StepTimes`: hur lång tid stegen tog, mätt av den som kör dem | 2 |
| `src/sim/stress.ts` | Stresskörningar: `stressUnits` (extra enheter delade på båda sidor) och `startStress` (deras första order) i lägena `still`, `gather` och `fight` | Efter MVP |
| `src/sim/determinism.test.ts` | Samma frö och samma inspelade order ger samma spel, steg för steg: kontrollsumma av hela spelläget efter varje steg | Efter MVP |
| `src/sim/math.ts` | Räkning som ger samma svar i alla JavaScript-motorer: `length`, `sin` och `cos`, byggda av de fyra räknesätten, kvadratrot och rest | M0 |
| `src/sim/lockstep.ts` | Turer och orderkö för lockstep: `createSession`, `submit` (ge en order), `step` (utför det som är dags och stega spelet), `receive` (ta emot den andras order eller spelläge), `isReady`, `resend`, `takeOutbox`, `adoptState`. Kontrollsummor en gång i sekunden och omsynkning från värdens spelläge | M1, M2 |
| `src/data/lockstep.ts` | `LOCKSTEP_CONFIG`: steg per tur, turers fördröjning, flest turer per meddelande, steg mellan kontrollsummorna, kontrollsummor per meddelande | M1, M2 |
| `src/sim/testOrders.ts` | Två skriptade spelare för tester: `prepared` (ett spel där båda sidor har en liten bas) och `scriptedOrder` (en order av slumpat slag) | M1 |
| `tests/e2e/lockstep.spec.ts` | Order genom turerna i webbläsaren: direkt mot datorn, 8 steg senare med `?lockstep=2`; och att spela sida 1 med `?side=1` | M1 |
| `src/sim/checksum.ts` | `checksum` (32 bitar över hela spelläget, tal bit för bit) och `firstDifference` (var två lägen först skiljer sig) | M0 |
| `tests/e2e/determinism.spec.ts` | Varje webbläsarmotor spelar tre matcher och jämför sin kontrollsumma varje spelsekund med Nodes. Körs i Chromium, Firefox och WebKit i CI | M0 |
| `src/sim/rng.ts` | Frösatt slumpgenerator (mulberry32) och `parseSeed` | 2 |
| `src/sim/map/iso.ts` | Isometrisk matematik: ruta ↔ världspixlar, begränsning till kartan | 1 |
| `src/sim/map/grid.ts` | Typerna `GameMap` och `Cave`, rutuppslag, gångbarhet, spegling, avstånd, `isReachable` | 2, 7 |
| `src/sim/map/mapgen.ts` | `generateMap`: kartgenerering, inklusive grottor och startdammen; `fishingSites` och `hasFishingSite` | 2, 7 |
| `src/render/scenes/GameScene.ts` | Skapar spelet, vyerna och styrningen, driver simuleringen, registrerar testgränssnittet | 1, 2, 3 |
| `src/render/scenes/UiScene.ts` | Gränssnittet ovanpå spelet: resursraden, markeringspanelen, kommandopanelen, knapparna "Bas" och "Avmarkera", varningstext, startskärm och slutskärm | 3, 4, 5, 7, 10 |
| `src/render/session.ts` | "Spela igen": laddar om sidan och låter den nya sidan hoppa över startskärmen, och kan be den om ett bestämt frö (`restartGame(seed)`, `takeSeedRequest`). Minns den valda svårighetsgraden, den valda banan och de valda klanerna så länge fliken är öppen (`rememberLevel`, `rememberedLevel`, `rememberMap`, `rememberedMap`, `rememberRaces`, `rememberedRaces`) | 10, B1, R1a |
| `src/render/matchSetup.ts` | Vilket frö och vilken bana matchen får: `chooseSeed` (begärt frö, adressens, testlägets fasta eller ett lottat) och `chooseMap` (adressens bana eller den spelaren valde senast). Rena funktioner; slumpen ges som argument | B1 |
| `src/render/views/MapView.ts` | Ritar mark, vatten och strand, träd, bärsnår och klippor, det tömda källor lämnar kvar, och fiskeplatsernas märken | 1, 2, 4 |
| `src/render/scenery/scenery.ts` | Miljöns regler som rena funktioner: vilken bild en ruta får, bärsnårets lägen, vad en tömd källa lämnar, vattenrutans strandbitar | – |
| `src/render/scenery/SceneryLibrary.ts`, `assets.ts` | Laddar miljöns atlas och färgar den per spelare (grottans vimpel) | – |
| `src/render/views/EntityView.ts` | Ritar enheter och byggnader, interpolerar rörelse, ritar markeringar, livstaplar, vita flaggor och stridseffekter | 3, 4, 6, 7 |
| `src/render/views/SelectionView.ts` | Ritar dragrutan, orderringar och ringen under ett finger som hållits kvar | 3, 10 |
| `src/render/views/PlacementView.ts` | Ritar byggnaden som placeras: fotavtryck, bild, förklaring och arbetsplatser | 6 |
| `src/render/views/CaveView.ts` | Ritar grottorna (bild ur miljöns atlas, vimpel i ägarens färg) och antalet djur i dem | 7, 8 |
| `src/render/views/FogView.ts` | Ritar krigsdimman | 8 |
| `src/render/views/visuals.ts` | Mått som ritning och klickträffar delar: figurers och byggnaders höjd, klickrutan för träd och bärsnår (`SCENERY_PICK`, `pickBoxOf`), och platshållarformerna som finns kvar som reserv | 3 |
| `src/render/input/CameraController.ts` | Kamerapanorering med tangenter, skärmkant och mittenknapp; `panBy` för fingret | 1, 10 |
| `src/render/input/SelectionController.ts` | Markering, dragruta och order (flytta, samla, anfalla, hjälpa till att bygga) med mus och tangentbord; `tapAt` och `selectBox` för fingret | 3, 4, 6, 7, 10 |
| `src/render/input/PlacementController.ts` | Byggplacering: kontur som följer musen, klick placerar, högerklick och Esc avbryter. På pekskärm: tryck flyttar konturen, tryck på konturen bygger. En mur dras ut i en linje: tryck, dra, släpp; på pekskärm tryck för start, tryck för slut, tryck på linjen | 6, 10 |
| `src/render/input/TouchController.ts` | Ett finger på kartan: tryck, dra (kamera) eller håll och dra (dragruta) | 10 |
| `src/render/input/touchGesture.ts` | Fingrets lägen som rena funktioner: väntar, hållet, panorerar, dragruta | 10 |
| `src/render/input/selection.ts` | Markeringsregler som rena funktioner | 3 |
| `src/render/input/picking.ts` | Vilken enhet, byggnad eller resurskälla som ligger under en punkt eller i en ruta | 3, 4 |
| `src/render/ui/selectionInfo.ts` | Texten i markeringspanelen | 3 |
| `src/render/ui/layout.ts` | Var resursraden, markeringspanelen, HUD-knapparna, varningstexten, startskärmen och slutskärmen ligger på skärmen | 3, 4, 7, 10 |
| `src/render/ui/commandPanel.ts` | Kommandopanelens innehåll, placering och klickträffar | 5 |
| `src/testing/testHooks.ts` | Typer för och installation av `window.__TEST__` | 1, 2, 3 |
| `tests/e2e/helpers.ts` | Hjälpfunktioner för Playwright | 1, 2, 3 |
| `tests/e2e/phase1-map-camera.spec.ts` | Webbläsartester för fas 1 | 1 |
| `tests/e2e/phase2-terrain.spec.ts` | Webbläsartester för fas 2 | 2 |
| `tests/e2e/phase3-units.spec.ts` | Webbläsartester för fas 3 | 3 |
| `tests/e2e/phase4-gathering.spec.ts` | Webbläsartester för fas 4 | 4 |
| `tests/e2e/phase5-training.spec.ts` | Webbläsartester för fas 5 | 5 |
| `tests/e2e/phase6-building.spec.ts` | Webbläsartester för fas 6 | 6 |
| `tests/e2e/phase7-combat.spec.ts` | Webbläsartester för fas 7 | 7 |
| `tests/e2e/phase8-fog.spec.ts` | Webbläsartester för fas 8 | 8 |
| `tests/e2e/phase9-ai.spec.ts` | Webbläsartester för fas 9 | 9 |
| `tests/e2e/phase10-touch-start.spec.ts` | Webbläsartester för fas 10: startskärm, hela flödet, basknapp, pekstyrning, telefonskärm | 10 |
| `tests/e2e/races.spec.ts` | Webbläsartester för rasbegreppet: båda sidor är björnar med rasens start, allt ritas från rasens bilder, och byggmenyn har rasens byggnader | R0 |
| `tests/e2e/maps.spec.ts` | Webbläsartester för banorna: valet på startskärmen, `?map=`, slutskärmens rad och "Samma karta", telefon stående och liggande | B1 |
| `tests/e2e/tigers.spec.ts` | Webbläsartester för tigrarna: valet av klan och motståndare på startskärmen, `?race=` och `?enemy=`, byggmenyn, Klohall och Glödklo med tigrarnas bilder, "bygg en Lya", och att startskärmen får plats på fem skärmstorlekar | R1a |
| `tests/e2e/apes.spec.ts` | Webbläsartester för aporna: valet på startskärmen, `?race=ape` och `?enemy=ape`, byggmenyn, Stavgård och Stavbroder med apornas bilder, Plockarens pris och takt, "bygg en Trädkoja", och Slungarens sten i luften | R4a |
| `src/sim/apes.test.ts` | Apornas värden mot de godkända, byggnadernas liv och byggtid, åkerns och fiskets takt, uppgraderingarna, start, vinstregel, insamling och bygge i tid, dueller, stenen, datorspelaren och skriptade spelare som apor | R4a |
| `src/sim/tigers.test.ts` | Tigrarnas värden mot de godkända, byggnadernas 75 % av livet, uppgraderingarna, start, vinstregel, dueller, datorspelaren som tigrar och skriptade spelare som tigrar | R1a |
| `src/sim/balance.test.ts` | Balansmålen som enhetstester: matchlängd AI mot AI, försvar mot första vågen | 10 |
| `src/data/population.ts` | Det hårda befolkningstaket | Efter MVP |
| `src/sim/population.test.ts` | Enhetstester för befolkningsreglerna: plats, träning mot platsen, förlorad bostad | Efter MVP |
| `tests/e2e/population.spec.ts` | Webbläsartester för befolkningen: räknaren, meddelandet, Idet, datorspelaren | Efter MVP |
| `src/render/characters/characters.ts` | Vilka enhetstyper som ritas som figurer, och var deras filer ligger | Efter MVP |
| `src/render/characters/CharacterLibrary.ts` | Laddar atlaserna för de enhetstyper som finns i matchen (sidornas raser) och färgar en kopia per spelare | Efter MVP, R0 |
| `src/render/characters/recolor.ts` | Lagfärgen: räknar om atlasens pixlar via masken | Efter MVP |
| `src/render/characters/animation.ts` | Väljer animation, riktning och bildruta för en enhet | Efter MVP |
| `src/render/characters/atlas.test.ts` | Kontrollerar den incheckade atlasen mot storleksstandarden och mot spelets mått | Efter MVP |
| `tests/e2e/characters.spec.ts` | Webbläsartester för figurerna | Efter MVP |
| `src/render/buildings/buildings.ts` | Vilka byggnadstyper som ritas från bilder, och var deras filer ligger | Efter MVP |
| `src/render/buildings/BuildingLibrary.ts` | Laddar atlaserna för de byggnadstyper som finns i matchen (sidornas raser) och färgar en kopia per spelare | Efter MVP, R0 |
| `src/render/buildings/stage.ts` | Väljer bild efter byggstadium, och avgör vad en byggnad täcker på skärmen (för klick och för enheter bakom den) | Efter MVP |
| `src/render/views/buildingAtlas.test.ts` | Kontrollerar byggnadernas atlaser mot spelets fotavtryck och storleksstandarden | Efter MVP |
| `tests/e2e/buildings.spec.ts` | Webbläsartester för byggnaderna | Efter MVP |
| `assets/buildings/` | Byggnadernas atlaser, som spelet laddar | Efter MVP |
| `tools/blender/` | Figurpipelinen: bygger figurer i Blender och renderar dem. Se "Figurpipeline" | Efter MVP |
| `assets/previews/` | Förhandsbilder av figurer, för granskning | Efter MVP |
| `assets/characters/` | Figurernas atlaser, som spelet laddar: `<ras>_<enhet>/<namn>.png`, `_mask.png` och `.json` | Efter MVP |
| `.github/workflows/ci.yml` | Lint, Vitest, bygge och Playwright på pull requests | 1 |
| `.github/workflows/deploy.yml` | Lint, Vitest, bygge och publicering till GitHub Pages vid push till `main` | 1 |

## Koordinatsystem

Definieras i `src/sim/map/iso.ts`.

- **Rutkoordinater** är kontinuerliga. Ruta `(tx, ty)` täcker
  `[tx, tx+1) × [ty, ty+1)`. Heltalspunkten `(tx, ty)` är rutans övre hörn
  och `(tx+0.5, ty+0.5)` dess mitt.
- **Världspixlar:** övre hörnet av ruta `(0, 0)` ligger i origo, x växer åt
  höger och y nedåt. `x = (tx − ty) · 32`, `y = (tx + ty) · 16`.
- Rutans x-axel pekar alltså ned åt höger på skärmen och y-axeln ned åt
  vänster. Kartans hörn: `(0,0)` överst, `(64,0)` till höger, `(0,64)` till
  vänster, `(64,64)` nederst.
- Spelaren startar vid ruta `(9, 54)` (vänstra hörnet på skärmen) och
  motståndaren vid `(54, 9)` (högra hörnet).

## Simulering (`src/sim/`)

### Tillstånd

`GameState` är ren data (går att kopiera med `structuredClone` och jämföra):

| Fält | Innehåll |
|---|---|
| `seed` | Fröet spelet skapades från |
| `tick` | Antal körda simuleringssteg |
| `rng` | Slumpgeneratorns tillstånd (`{ s }`) |
| `map` | `GameMap`: `width`, `height`, `terrain` (rad för rad, index `y · width + x`), `resourceAmount` (enheter kvar i varje rutas källa, samma index), `startPositions` (0 = spelaren, 1 = motståndaren) |
| `players` | En `PlayerState` per sida: `race` (sidans ras, ett namn ur `RACES`), `resources` (`food`, `wood`), `visibility` (vad sidan vet om varje ruta, samma index som `terrain`) och `ai` (datormotståndarens minne, eller `null` för en sida som spelas av en person) |
| `fogEnabled` | Om krigsdimman är på. Av betyder att alla ser allt |
| `entities` | Alla enheter och byggnader, i den ordning de skapades |
| `nextEntityId` | Id för nästa entitet. Id:n återanvänds aldrig |
| `winner` | Sidan som har vunnit, eller `null`. När den är satt står simuleringen still |
| `events` | Vad som hände under det senaste steget (`SimEvent`). Byts ut varje steg |

`map.caves` är en lista av `Cave`: `id`, `owner`, `x`, `y`, `occupants`
(typerna på djuren i grottan) och `reserved` (platser hållna åt djur som är
på väg dit). Varje grotta har dessutom terrängen `cave` på sin ruta.

`Unit`: `id`, `kind: 'unit'`, `type`, `owner`, `x`/`y` (kontinuerliga
rutkoordinater, rutans mitt är `+0.5`), `prevX`/`prevY` (läget före senaste
steget, för interpolation), `hp`, `path` (rutor kvar att gå, nästa först),
`task` (vad enheten gör utöver att gå), `carryType` och `carryAmount`
(buren resurs) och `attackCooldown` (steg tills nästa slag).

`UnitTask` är `{ kind: 'idle' }`, en `BuildTask` (`buildingId`), en
`AttackTask` (`targetId`, `repathTicks`, `aim`), en `FleeTask` (`caveId`; enheten
har kapitulerat) eller en `GatherTask`: `resource`, `node`
(källans ruta), `phase` (`toSource`, `gathering`, `toDropoff`),
`workTicks` (steg arbetade mot nästa enhet) och `dropoffId`.

`Building`: `id`, `kind: 'building'`, `type`, `owner`, `x`/`y` (rutan i
fotavtryckets hörn med lägst x och y), `hp`, `maxHp` (livet som hel, med
sidans uppgraderingar; se "Uppgraderingar"), `complete` (falskt medan
byggnaden byggs), `buildProgress` (utfört arbete i arbetarsteg), `queue` (enhetstyper som
väntar på träning, den första tränas just nu; alla är redan betalda) och
`trainTicks` (steg nedlagda på den första). Storleken står i
`BUILDING_DEFS`. Storiden är 3×3 och centrerad på sidans startposition.
Visthuset är 2×2 och Krigshallen 3×3. En ofärdig byggnad har ingen funktion
men blockerar sina rutor. Under bygget är `hp` ett decimaltal; det avrundas
när byggnaden blir klar och när det visas.

Terrängtyper: `grass` (gångbar), `tree`, `berries`, `rock`, `water` (blockerar).

### Tidssteg

- `tick(state)` kör ett steg: tömmer `events`, sedan `runAi`, `produceUnits`,
  `researchUpgrades`, `constructBuildings`, `repairBuildings`,
  `gatherResources`, `resolveCombat`, `shootFromBuildings`,
  `flyProjectiles`, `resolveSurrenders`, `healUnits`, `moveUnits`,
  `separateUnits`, `settleUnits`, `updateVisibility`, och till sist ökas
  `state.tick`. När `winner` är satt gör `tick` ingenting. (Listan
  rättades i fas F2 så att den stämmer med `tick.ts`; den saknade fyra
  steg från tidigare faser.)
- `consumeSteps(clock, elapsedMs, stepMs, maxSteps)` samlar bildrutetid och
  ger antalet steg som ska köras. Resten sparas till nästa bildruta. Fler än
  `maxTicksPerFrame` (5) steg per bildruta körs aldrig; överskjutande tid
  kastas.
- 20 steg/s, alltså 50 ms per steg (`TICK_MS`).

### Kommandon

`applyCommand(state, command)` är den enda vägen in i simuleringen för
spelare, AI och tester. Ett kommando utförs i samma ögonblick som
`applyCommand` anropas. **Spelarens order anropar inte `applyCommand`
själva**: de går genom turerna i `src/sim/lockstep.ts` (se "Turer och
orderkö" nedan), som anropar `applyCommand` när orderns steg är inne.
Datorspelaren anropar det inifrån steget, och testgränssnittets
`command` direkt.

`checkCommand(state, command)` svarar vad ett kommando skulle svara om
det utfördes nu, utan att utföra det: det körs på en kopia av spelläget
(`structuredClone`, 1,7 ms med 400 enheter).

Svaret är en `CommandResult`: `{ ok: true }`, eller `{ ok: false, reason }`
där `reason` är `insufficientResources` (med `missing`, listan över resurser
som fattas), `populationCap`, `queueFull`, `invalidPlacement` (med
`problem`: `blocked`, `unexplored`, `needsShore` eller `noWorkPlace`) eller
`invalid`. En nekad order
ändrar ingenting i tillståndet.

| Kommando | Fält | Verkan |
|---|---|---|
| `move` | `player`, `unitIds`, `x`, `y` (målruta) | Spelarens egna enheter i listan får en väg till målet. Avbryter pågående insamling; lasten behålls |
| `gather` | `player`, `unitIds`, `x`, `y` (källans ruta) | Spelarens egna enheter i listan börjar samla från källan. Ingen verkan om rutan saknar resurs |
| `work` | `player`, `unitIds`, `buildingId` | Enheterna börjar arbeta på en egen färdig byggnad som ger en resurs (en Odling eller en Fiskehytta). `invalid` om byggnaden inte är egen, färdig eller saknar `work`. En enhet som inte får plats behåller sin uppgift |
| `train` | `player`, `buildingId`, `unit` | Lägger enheten i byggnadens kö och drar kostnaden direkt |
| `cancelTrain` | `player`, `buildingId`, `index` (plats i kön) | Tar bort enheten ur kön och återbetalar hela kostnaden |
| `build` | `player`, `unitIds`, `building`, `x`, `y` (fotavtryckets lägsta hörn) | Placerar ett bygge, drar kostnaden och skickar enheterna att bygga |
| `construct` | `player`, `unitIds`, `buildingId` | Skickar enheterna att hjälpa till med ett pågående bygge |
| `research` | `player`, `buildingId`, `upgrade` | Lägger nästa nivå av uppgraderingen i byggnadens kö och drar priset direkt. `invalid` om byggnaden inte är en egen färdig byggnad som arbetar fram den uppgraderingen, om en nivå av den redan väntar eller arbetas fram någonstans, eller om sidan har alla nivåer |
| `cancelResearch` | `player`, `buildingId`, `index` (plats i kön) | Tar bort uppgraderingen ur kön och återbetalar hela priset |
| `trade` | `player`, `buildingId`, `pay`, `receive` (resurser) | Byter direkt: byggnadens `trades.pay` av `pay` dras och `trades.receive` av `receive` läggs till. `invalid` om byggnaden inte är en egen färdig byggnad som byter, om `pay` och `receive` är samma eller inte är resurser; `insufficientResources` (med `missing: [pay]`) om sidan har för lite |
| `repair` | `player`, `unitIds`, `buildingId` | Skickar enheterna att laga en egen färdig byggnad som har förlorat liv. `invalid` om byggnaden inte är egen, inte färdig eller hel, eller om ingen av enheterna kan laga. En enhet som inte får plats intill byggnaden behåller sin uppgift |
| `attack` | `player`, `unitIds`, `targetId` | Enheterna anfaller en fientlig enhet eller byggnad tills den är besegrad |

Enheter som har kapitulerat lyder inga kommandon.

Så fördelas en grupp vid `move`:
1. Målrutan begränsas till kartan. Är den ett hinder blir samlingspunkten
   den nåbara ruta som ligger närmast (`nearestReachable`, räknat från
   enheten med lägst id).
2. `nearestFreeTiles` ger en ruta per enhet kring samlingspunkten. Rutor där
   andra enheter står eller är på väg hoppas över.
3. Varje enhet tar den lediga ruta som ligger närmast den själv och får sin
   väg med `findPath`.

### Turer och orderkö (`lockstep.ts`, fas M1)

I en match mellan två spelare kör var och en simuleringen, och bara order
skickas. Spelen håller sig lika så länge båda utför samma order i samma
steg. En order utförs därför inte när den ges.

- **Turer.** Matchen delas i turer om `stepsPerTurn` (4) steg, 200 ms.
- **Fördröjning.** En order som ges i steg s utförs i steg s +
  `delayTurns` × `stepsPerTurn` (2 × 4 = 8 steg, 400 ms), hos båda.
  Mot datorn är fördröjningen 0: ordern utförs direkt, och inget skickas.
  Det är samma kod i båda fallen (`submit`).
- **Försegling.** När en tur är slut förseglas de order som gavs under
  den och läggs i `outbox` som ett `OrderMessage`. Turen `delayTurns`
  senare kan inte börja förrän varje spelares förseglade order från den
  här har kommit (`isReady`); `step` svarar då falskt och ändrar inget.
- **Ordning.** Order för samma steg utförs sida för sida i `humans`
  ordning (sida 0 före sida 1), och varje sidas i den ordning de gavs.
- **Meddelandet** bär avsändarens sida, hur långt avsändaren har den
  andras order (`have`), och alla avsändarens förseglade turer som
  mottagaren inte har bekräftat, äldst först, högst
  `maxTurnsPerMessage` (50). Ett meddelande som tappas, kommer sent,
  två gånger eller i fel ordning gör därför ingen skada: nästa lagar
  det. `resend` lägger meddelandet i `outbox` igen, för den som står
  stilla och väntar.
- **`receive` litar inte på avsändaren.** Ett meddelande avvisas helt om
  det kommer från en sida som inte är en annan spelares, bär en order
  för någon annans enheter, eller en order utanför den tur den måste
  höra till.
- **Svaret på en order.** Med fördröjning svarar `submit` vad ordern
  skulle svara nu (`checkCommand`). En order som skulle avvisas nu
  skickas inte. Vad som verkligen hände står i `session.outcomes` när
  orderns steg har körts.
- **Tillståndet** (`Session`) är ren data, skild från `GameState` och
  inte med i kontrollsumman. Turer som har utförts och bekräftats
  glöms, fyra turer efter att de utfördes (se omsynkningen nedan).
- **Kontrollsummor** (fas M2). Efter vart `checkEvery` (20) steg, en
  gång i sekunden, tar varje spelare `checksum` av hela spelläget och
  sparar den per steg. Varje meddelande bär avsändarens tre senaste
  (`checksPerMessage`). Har båda en kontrollsumma för samma steg och de
  skiljer sig har spelen glidit isär: `session.stopped` blir `diverged`,
  `step` och `submit` vägrar, och händelsen läggs i
  `session.divergences`. Den som upptäcker det och inte är värd skickar
  sitt meddelande direkt, så att värden får veta. Mot datorn tas inga
  kontrollsummor.
- **Omsynkning.** Värden (`session.host`, förvalt den första sidan)
  börjar en ny epok (`epoch`), skickar hela sitt spelläge som ett
  `StateMessage` och väntar (`stopped` är `resyncing`); `resend` skickar
  samma spelläge igen. Den andra gör sitt spel likt värdens
  (`adoptState`), tar epoken, glömmer sina kontrollsummor och svarar med
  ett vanligt meddelande. När värden får ett meddelande med den nya
  epoken går båda vidare.
  - Kontrollsummor jämförs bara inom samma epok: de äldre hör till ett
    spel som är utbytt.
  - Den som tar över kan ha legat upp till `delayTurns` turer före
    värden. Den backas då och spelar om de stegen, och behöver deras
    order igen; därför behålls utförda turer. Låg den efter förseglas
    de turer den hoppar över som tomma.
  - Order som gavs men inte hunnit förseglas tappas hos den som tar
    över.
- **`adoptState(target, source)`** byter ett spelläge mot ett annat på
  plats: `target`, `target.map` och kartans listor (`terrain`,
  `resourceAmount`, `startPositions`, `caves`) är samma objekt som
  förut, med det andra spelets innehåll. Bilden håller i dem.
- **Spår** (`trace`, på i testläge): en kopia av spelet sparas vid de tre
  senaste kontrollsummorna. Värdens `StateMessage` bär dess kopia från
  steget där felet hittades (`trace`), och den som tar över räknar ut
  var dess eget spel skilde sig med `firstDifference` och sparar det i
  `divergences[].where`.
- **Meddelanden** är `OrderMessage` (`kind: 'orders'`) eller
  `StateMessage` (`kind: 'state'`). `receive(session, message, state)`
  tar emot båda; spelet behövs för ett `StateMessage`, som avvisas om
  det inte kommer från värden.
- Att skicka meddelandena är inte den här modulens sak. I testerna gör
  en förbindelse i minnet det (`BadLine` i `lockstep.test.ts`), som
  tappar, fördröjer, dubblar och kastar om.

I spelet (`GameScene`):

- Alla spelarens order går genom `GameScene.issue`, som anropar
  `submit`. Det gäller markeringens högerklick, placeringen av
  byggnader, och kommandopanelens knappar och kö.
- `runSteps` anropar `step` i stället för `tick`. Efter varje steg visas
  spelarens egna order som avvisades först när de utfördes
  (`showRefusal`), på samma sätt som en order som avvisas direkt.
- Vilken sida spelaren har är `options.side` (`this.local`), inte
  längre en konstant. Den andra sidan är `this.opponent`.
- `getAlert` visar "Spelen har glidit isär – synkar om" medan
  `session.stopped` är satt. Det kan inte hända förrän det finns en
  andra spelare.
- Ännu finns ingen förbindelse och inget sätt att starta en match mellan
  två spelare. Fördröjningen går att pröva ensam med `?lockstep=2`.

### Vägsökning

- `findPath(grid, from, to)`: A* i åtta riktningar. Raka steg kostar 10 och
  diagonala 14. Ett diagonalt steg kräver att båda rutorna det passerar
  mellan är fria, så enheter skär aldrig ett hinders hörn. Lika bra vägar
  avgörs av ordningen de hittades i, så resultatet är alltid detsamma.
- Resultatet är rutorna att gå igenom, utan startrutan och med målet sist.
  Tom lista betyder "redan framme" eller "går inte att nå".
- Är målet ett hinder eller utanför kartan går vägen till närmaste nåbara
  ruta. Bland rutor lika nära målet väljs den med färst steg från starten,
  så en enhet som skickas mot ett träd stannar på sin egen sida av det.
- Är målet fri mark som inte går att nå ger `findPath` en tom väg.
  **`pathTowards(grid, from, to)`** går då i stället till den nåbara ruta
  som ligger närmast målet (`nearestReachable`): en enhet som skickas
  till en avstängd plats går så nära den kan. Flyttordern och omledningen
  använder den; övriga uppgifter använder `findPath` som förut.
- **`buildPathGrid(state, owner?)`** räknar ut hindren för en sidas
  enheter: icke gångbar terräng och byggnaders fotavtryck. En byggnad med
  `walkable` i `BUILDING_DEFS` (en Odling) är inget hinder: enheter går
  över den. En port (`wall: 'gate'`) är inget hinder för sin ägare,
  färdig eller inte, men för alla andra. Utan `owner` är alla portar
  stängda. Vatten är alltid ett hinder; det finns ingen vägsökning på
  vatten. Enheter blockerar inte (GDD avsnitt 10). Rutnätet byggs om vid
  varje kommando och sparas inte.
- **`reachableTiles(grid, from)`** svarar på vilka rutor en enhet kan gå
  till: ett tal per ruta, 1 där den når. Att gå är lika åt båda håll, så
  från en öppen ruta når enheten precis de rutor som ligger i samma
  **region**. Rutnätets regioner räknas ut en gång, första gången någon
  frågar (`PathGrid.regions`, en genomsökning av hela kartan), och svaret
  delas av alla som frågar från samma region. Det får därför inte ändras
  av den som får det. Från en ruta som inte är öppen, t.ex. en som ett
  bygge just har ställts på, kan rutorna runt om ligga i flera regioner;
  då söks det utåt från rutan som före prestandafasen. Ett rutnät ändras
  inte efter att någon har frågat; den som ändå gör det måste ta bort
  `regions`. Regionerna lever lika länge som rutnätet: ett steg i
  `PathGrids`, eller en order.
- **`PathGrids`** håller ett rutnät per sida, byggt första gången det
  efterfrågas (`grids.for(owner)`), och töms med `invalidate()` när något
  på marken ändras. Strid, samlande, kollision och omledning använder
  den, så att varje enhet får sin egen sidas rutnät.
- **`buildBreachGrid(state, owner)`** är rutnätet som det vore om den
  andra sidan inte hade några murar: dess delar och portar är öppen mark.
  En väg över det visar var en mur måste brytas igenom (se
  Datormotståndaren).
- **Omledning när marken ändras (`pathfinding/reroute.ts`).** Varje enhet
  behåller sitt mål, sista rutan i vägen, och får en ny väg dit:
  - `rerouteBlockedUnits(state)` anropas när något har ställts i vägen
    (ett bygge eller en mur placeras). Bara enheter vars väg inte längre
    går att gå (`isPathOpen`) får en ny, med `pathTowards`: runt hindret,
    eller så nära målet det går.
  - `rerouteForOpening(state)` anropas när något som stod i vägen är
    borta (en byggnad rasar, eller en port sätts in i en mur). Varje
    enhet på väg får den nya vägen om den är billigare än den den har
    (`pathCost`, 10 per rakt steg och 14 per diagonalt).
  - En enhet som redan har stannat har ingen väg och inget mål kvar; den
    leds inte om.
- Ett träd som försvinner gör bara fler rutor gångbara, så befintliga
  vägar förblir giltiga; då räknas inget om.

### Förflyttning

`moveUnits` flyttar varje enhet `fart / 20` rutor per steg mot mitten av
nästa ruta i vägen. Sträcka som blir över när en ruta nås används mot nästa,
så farten är jämn genom hörn. Diagonala steg är √2 rutor långa och tar
motsvarande längre tid.

### Produktion

- `queueUnit` nekar i den här ordningen: fel byggnad eller enhetstyp
  (`invalid`), full kö (`queueFull`, högst 5), fullt befolkningstak
  (`populationCap`), för lite resurser (`insufficientResources`).
- Befolkningstaket (30) räknar både befintliga enheter och enheter i kö
  (`reservedPopulation`), så befolkningen kan aldrig gå över taket.
- `produceUnits` ökar `trainTicks` med 1 per steg för den första i kön. En
  Samlare tar 240 steg (12 s). Den färdiga enheten ställs på den lediga ruta
  som ligger närmast byggnadens framsida (`buildingFrontTile`), där ingen
  annan enhet står eller är på väg. Finns ingen ledig ruta väntar enheten
  färdigtränad.
- Att avbryta den enhet som tränas nollställer `trainTicks`; nästa i kön
  börjar från början.

### Befolkning

- **Plats** (`populationRoom`): summan av `housing` för sidans färdiga
  byggnader (`BUILDING_DEFS`), högst `POPULATION_CONFIG.hardCap` (50).
  Storiden ger 5 och varje Ide 5. En byggnad under uppförande ger inget.
- **Upptagen plats** (`reservedPopulation`): summan av `population`
  (`UNIT_DEFS`, i dag 1 för alla) för sidans enheter som inte har
  kapitulerat, plus enheterna i alla dess produktionsköer.
- **Träning** (`queueUnit`): nekas om upptagen plats plus den nya enhetens
  kostnad överstiger platsen. Skälet är `housingFull` när fler bostäder
  skulle hjälpa och `populationCap` när platsen redan är 50. Inget dras
  och inget köas.
- **Förlorad bostad:** platsen räknas om från de byggnader som finns, så
  den sjunker i samma steg som en bostad försvinner. Inga enheter tas
  bort; befolkningen kan alltså vara större än platsen. En enhet som redan
  står i kö tränas klart.
- Värdet 30 som fanns förut låg i `START_CONFIG.populationCap` och är
  borttaget.

### Strid

- Skada per slag = anfallarens `damage` − målets `armor`, minst 1.
  Ramkrigare: skada 10, rustning 1, ett slag var 24:e steg (1,2 s). Samlare:
  skada 3, rustning 0, ett slag var 30:e steg.
- Räckvidd: närstrid. Enhetens ruta ska ligga intill målets ruta (även
  diagonalt), eller intill en byggnads fotavtryck.
- `resolveCombat` gör för varje enhet som inte har kapitulerat: räknar ned
  `attackCooldown`; låter en sysslolös, stillastående enhet med
  `aggroRadius` välja närmaste fientliga **enhet** inom radien (6 rutor för
  Ramkrigare; byggnader väljs aldrig självmant); och låter en enhet med
  anfallsuppgift slå om målet är inom räckhåll, annars gå mot det.
- Förföljelse: en enhet utan väg söker en direkt. En enhet med väg ser
  efter var 10:e steg (0,5 s, `COMBAT_CONFIG.repathInterval`) om den
  behöver en ny: står målet kvar på samma ruta som när vägen söktes
  (`task.aim`, för en byggnad dess hörn) och går vägen fortfarande att gå
  (`isPathOpen`) behåller den vägen (`isDueToSeek`). Annars söker den.
  `approachPath` väljer en ruta intill målet där ingen annan står eller är
  på väg, så att anfallare sprider sig runt målet.
- **Högst 40 sökningar per steg** (`seekPaths`,
  `COMBAT_CONFIG.searchesPerStep`). `resolveCombat` samlar de enheter som
  vill söka väg till sitt mål och låter dem söka sist i stridssteget: de
  som har väntat längst först, och bland dem lägst id. Resten behåller
  den väg de har, eller står, och är bland de första i nästa steg.
  `repathTicks` under noll säger hur många steg enheten har väntat. 40
  per steg är 400 på en halv sekund, alltså alla enheter en match kan ha;
  med fler som jagar samtidigt får var och en sin tur mer sällan (med 500
  var trettonde steg).
- **Fullt runt målet:** är varje ruta intill målet tagen får enheten en väg
  till närmaste lediga ruta längre ut och väntar där (`task.waiting`). Den
  tittar efter en plats igen var 10:e steg och går in när en blir ledig.
- **Ingen stannar på en upptagen ruta:** en enhet som är inom räckhåll men
  står på en ruta som någon annan står på, eller är på väg till, går vidare
  till en egen plats innan den slår (`standsOnTakenTile`). Av två som står
  på samma ruta behåller den med lägst id rutan.
- Målet blir ogiltigt när det är borta, har kapitulerat eller inte går att
  nå. Enheten blir då sysslolös, och en Ramkrigare letar nästa fiende själv.
- En byggnad vars liv når 0 rasar: den tas bort och rutorna blir fria. Är
  det huvudbyggnaden (`START_CONFIG.building`) sätts `winner` till andra
  sidan.

**Strid på avstånd** (Ramkastaren, i samma `systems/combat.ts`):

- En enhetstyp med `ranged` i `UNIT_DEFS` (`damage`, `range`, `cooldown`,
  `projectileSpeed`, `projectile`) kastar. `damage` och `attackCooldown`
  på samma enhet gäller dess slag på nära håll.
- **`attackMode(unit, target)`** avgör vilket: en enhet med `ranged`
  kastar på allt utom en fiende**enhet** på en ruta intill dess egen, som
  den slår (`'strike'`). På byggnader kastar den alltid. Enheter utan
  `ranged` slår alltid.
- **`throwDistance(from, target)`** är avståndet som räckvidden mäts med:
  till en enhets mitt, och till närmaste punkt på en byggnads fotavtryck
  (0 på byggnaden). Tornets räckvidd mäts däremot från tornets mitt; det
  är därför en Ramkastare med 7 når ett torn med 6 utan att nås.
- **`pursueOrThrow`**: är målet inom `range` och enheten inte står på en
  upptagen ruta (`standsOnTakenTile`, som i närstrid) stannar den där den
  är och kastar när nedräkningen är 0: `launchProjectile` med
  `throwDamage` (kastets skada plus Vapen), och `attackCooldown` sätts
  till `throwTicks` (28 steg). Annars går den dit `throwingPath` säger,
  och söker ny väg på samma villkor och i samma turordning som i
  närstrid.
- **`throwingPath`** väljer den ruta som ligger närmast enheten bland dem
  som (a) i sin helhet är inom räckvidd, alltså har mitten minst en halv
  rutdiagonal innanför den, (b) enheten kan gå till, och (c) ingen annan
  står på eller är på väg till. Utifrån blir det en ruta på räckviddens
  rand, och en grupp sprider sig längs randen. Finns ingen sådan ruta
  blir enheten sysslolös.
- **`task.threw`** på anfallsuppgiften säger om det senaste anfallet var
  ett kast eller ett slag. Bara ritningen läser det.
- **`provoke(state, victim, attackerId)`** anropas när ett spjut eller en
  pil har landat på en enhet som har liv kvar: en sysslolös,
  stillastående enhet med `aggroRadius` som ser den **enhet** som kastade
  tar den som mål. Ett torn är ingen enhet, så en pil väcker ingen.

### Uppgraderingar (`upgrades.ts`, `systems/research.ts`)

- **Data.** `UPGRADE_DEFS` har för varje uppgradering vad den ändrar
  (`stat`: `damage`, `armor` eller `gatherSpeed`), vilka enhetstyper den
  gäller (`units`) och nivåerna i ordning (`cost`, `time`, `bonus`). En
  byggnadstyp med `researches` i `BUILDING_DEFS` arbetar fram dem
  (Smedjan).
- **Sidans nivåer** står i `PlayerState.upgrades`, ett tal per
  uppgradering. Uppgraderingarna hör alltså till sidan, inte till
  byggnaden eller enheten: de gäller enheter som tränas senare och ligger
  kvar om Smedjan rivs.
- **Verkan räknas ut vid användningen**, inte genom att ändra enheterna:
  `upgradeBonus(state, player, unitType, stat)` summerar tilläggen för de
  nivåer sidan har. `unitDamage` och `unitArmor` används av
  `strikeDamage` och `shotDamage`; `gatherSpeed` delar tiden per
  resursenhet i `ticksPerUnit`, både vid källor på kartan och vid
  byggnader som ger arbete. De tre funktionerna tar därför `state`.
- **Kön.** `Building.research` är byggnadens kö och `researchTicks` hur
  långt den första har kommit. `queueResearch` drar priset för sidans
  nästa nivå (`nextUpgradeLevel`) och nekar om en nivå av samma
  uppgradering redan väntar eller arbetas fram i någon av sidans
  byggnader (`isBeingResearched`): då är "nästa nivå" alltid entydig, och
  `cancelResearch` kan ge tillbaka rätt pris. `researchUpgrades` körs
  varje steg efter träningen; när tiden är inne höjs sidans nivå och
  händelsen `upgradeDone` läggs.
- En byggnad som rivs tar sin kö med sig; inget betalas tillbaka.
- **Uppgraderingar för byggnader (fas F1).** `UPGRADE_DEFS` har två
  slag: `UnitUpgradeDef` (`stat`, `units`, nivåer med `bonus`) och
  `BuildingUpgradeDef` (`buildings`, `look`, nivåer med `hpFactor`,
  `armor`, `damage`, `range`); `isBuildingUpgrade` skiljer dem. Kön,
  priset och `PlayerState.upgrades` är desamma för båda, så Smedjan,
  `queueResearch` och `cancelResearch` behövde inte ändras.
  - `fortification(levels, type)` summerar vad sidans nivåer ger en
    byggnadstyp (`hpFactor`, `armor`, `damage`, `range`, `look`); utan
    uppgradering är det 1, 0, 0, 0 och inget utseende.
  - **En nivå kan ge en byggnadstyp något annat (fas S1).**
    `FortifyLevel.for` namnger, per byggnadstyp, de värden som avviker,
    och `fortifyBonus(level, type)` i `src/data/upgrades.ts` ger det
    som gäller för typen. Stentorn har `damage: 3` och `for: { vakttorn:
    { damage: 4 } }`: björnarnas torn får 4, tigrarnas 3. Både
    `fortification` och Smedjans knapptext går genom `fortifyBonus`, så
    spelet och texten kan inte gå isär.
  - **Skada, räckvidd och rustning räknas ut vid användningen**, som för
    enheter: `buildingAttack(state, building)` används av
    `shootingTarget`, `shootFromBuildings` och datorspelarens bedömning
    av fiendens torn; `buildingArmor` av `strikeDamage` och `shotDamage`.
  - **Livet lagras.** `Building.maxHp` sätts i `createBuilding` ur
    `buildingMaxHp(sidans nivåer, typ)`, och `refitBuildings(state,
    player)`, som `researchUpgrades` anropar när en nivå blir klar, räknar
    om det för alla sidans byggnader och skalar `hp` med samma andel (en
    färdig byggnad till ett heltal, minst 1; ett bygge i bråkdelar, som
    byggandet räknar). Bygge, lagning, livstaplar, datorspelaren och
    gränssnittet läser `building.maxHp` och aldrig `BUILDING_DEFS[typ].hp`.
  - **Lagning:** `lifePerWood(type, maxHp)` delar byggnadens hela liv
    med vad en hel lagning kostar, så priset för en hel lagning är
    detsamma för en byggnad av sten. `refitBuildings` skalar även
    `repairCredit`, livet som redan är betalt.

### Byggnader som skjuter (`systems/shooting.ts`)

- En byggnadstyp med `attack` i `BUILDING_DEFS` (`damage`, `range`,
  `cooldown`, `projectileSpeed`, `projectile`) skjuter av sig själv när
  den är färdig. I dag är det Vakttornet.
- **`shootFromBuildings`** körs varje steg efter närstriden. Byggnadens
  `attackCooldown` räknas ned; vid 0 väljer `shootingTarget` den närmaste
  fiendeenhet som sidan ser (`isAttackable`) inom `range` rutor från
  byggnadens mitt, vid lika avstånd den som kom först in i spelet. Finns
  en läggs en projektil i luften med `launchProjectile`
  (`systems/projectiles.ts`), som också lägger händelsen `shot`, och
  nedräkningen sätts till `shotTicks` (30 steg för tornet). Ett torn
  skjuter aldrig på byggnader.
- **`Projectile`**: `id` (ur samma räknare som enheterna), `owner`,
  `kind` (`arrow` eller `javelin`, `ProjectileKind` i `data/types.ts`),
  `sourceId` (ett torn eller en kastare), `targetId` (en enhet, eller för
  ett spjut också en byggnad), `startX/Y`, `x/y`, `prevX/Y`, `speed`
  (rutor per steg) och `damage` (bestämd när den sköts). Den ligger i
  speltillståndet, så en match är fortfarande helt bestämd av sitt frö.
- **`flyProjectiles`** flyttar varje projektil rakt mot målets nuvarande
  plats; för en byggnad är det fotavtryckets mitt. Är den inom ett stegs
  flykt landar den: målet förlorar `shotDamage` (skadan minus målets
  rustning, minst 1) och händelsen `projectileHit` läggs. En enhet utan
  liv kapitulerar (`surrender`), och en som har liv kvar kan svara
  (`provoke`, se Strid). En byggnad ger också `buildingAttacked` och
  rasar utan liv (`collapse`, som i närstrid). Har målet lämnat spelet
  eller kapitulerat tas projektilen bort utan verkan. En projektil lever
  vidare om den som sköt den är borta.
- Tornets synfält (8) är större än räckvidden (6), så `isAttackable`, som
  kräver att målet syns, hindrar aldrig ett skott inom räckvidden.

### Byggnader som läker (`systems/healing.ts`, fas F2)

- En byggnad läker om den har `heals` i `BUILDING_DEFS`: `hpPerSecond`
  och `range`. Örtstugan har det (3 och 4 sedan fas S1, 2 och 4 före)
  och tigrarnas Balsamhydda (2 och 4).
- `healUnits` körs efter `resolveSurrenders` och före `moveUnits`, så
  en enhet som just har besegrats har redan kapitulerat och får inget.
  För varje enhet frågas `healingOf`: det högsta `hpPerSecond` bland
  sidans färdiga läkande byggnader vars mitt (`buildingCentre`) ligger
  högst `range` rutor från enheten, rakt avstånd, gränsen inräknad.
  **Det högsta, inte summan**: två stugor läker inte fortare än en.
- `canBeHealed`: enheten har förlorat liv, har mer än 0 och har inte
  kapitulerat. Om den slåss spelar ingen roll.
- **Liv räknas i hela poäng.** `pointsThisStep(tick, perSecond)` är
  `floor((tick + 1) · takt / 20) − floor(tick · takt / 20)`: med 2 per
  sekund en poäng vart tionde steg, på samma steg för alla enheter. Det
  finns alltså ingen räknare per enhet och inget nytt i tillståndet; en
  enhet som kliver in i ringen får sin första poäng inom en halv
  sekund. Livet går aldrig över enhetens fulla liv.
- Avståndet räknas med `length` ur `src/sim/math.ts`, inte `Math.hypot`
  (lintregeln från fas M0), så att alla webbläsare får samma svar.
- Steget gör ingenting och kostar en genomgång av entiteterna när ingen
  läkande byggnad finns: fem hela matcher mellan två datorspelare, som
  aldrig bygger en, ger samma kontrollsumma som före fasen.

### Byte av resurser (`systems/trading.ts`, fas F2)

- En byggnad byter om den har `trades` i `BUILDING_DEFS`: `pay` och
  `receive`. Bara Bytesboden har det (100 och 50). Kursen gäller åt
  alla håll mellan resurserna.
- Kommandot `trade` prövar att byggnaden är egen, färdig och byter, att
  de två resurserna är olika och finns, och att sidan har `pay`. Bytet
  sker i samma steg. Inget lagras på byggnaden.
- Det är ett vanligt kommando: spelarens knapptryck går genom turerna i
  `lockstep.ts` som alla andra order, och de skriptade spelarna i
  `testOrders.ts` ger det (fall 13), så determinismtesterna spelar
  matcher med byten i.

### Kollision mellan enheter

Varje enhetstyp har en `radius` i rutor (`UNIT_DEFS`): Ramkrigare 0,45,
Samlare 0,36. Två enheter ska hålla mittpunkterna minst summan av sina
radier isär. Radien är alltid under 0,5, så två enheter som står mitt på
var sin grannruta rör aldrig varandra, och allt som räknar i rutor
(räckvidd, insamling, byggande, väntplatser) fortsätter att gälla.

- **`separateUnits`** körs efter förflyttningen. För varje par som är för
  nära knuffas de isär längs linjen mellan dem, hälften av överlappet per
  steg, dock högst 1,2 rutor/s (`COLLISION_CONFIG`). Det är långsammare än
  någon enhet går, så en enhet kan alltid tränga sig igenom och ingen
  fastnar, hur många som än trängs.
  - En enhet som går väjer för en som står still; två i samma läge delar
    på knuffen.
  - En stillastående enhet knuffas aldrig utanför sin ruta.
  - En gående enhet knuffas aldrig ut på mark den inte kan gå på.
  - Kapitulerade enheter är inte i vägen för någon.
  - Två enheter på exakt samma punkt får en riktning ur sina id:n, så att
    samma match alltid spelas likadant.
- **`settleUnits`** körs därefter. En sysslolös enhet som har stannat på
  en ruta där någon redan står (en enhet stannar där den är när målet
  försvinner) får en väg till närmaste lediga ruta. Enheter som samlar
  eller bygger får stå kvar; de knuffas bara isär inom rutan.
- **Uppställning:** en grupp som får en flyttorder ställer sig på varannan
  ruta runt målet, som de mörka rutorna på ett schackbräde
  (`groupTiles` i `commands.ts`). Närmaste grannar står då 1,4 rutor isär:
  64 pixlar i sidled eller 32 i höjdled på skärmen. Där marken inte räcker
  används även rutorna emellan. En ensam enhet går till själva målrutan.
- **I strid** står anfallare på rutorna intill sitt mål, alltså en ruta
  från målet och från varandra. Tätare än så blir det aldrig, men så tätt
  blir det i en närstrid.
- **Mjuk, inte hård:** enheter som går kan passera genom varandra under
  ett ögonblick. Två som går samma väg håller sig ungefär en halv ruta
  isär. Sidoglidning runt den man möter provades och togs bort: en enhet
  på väg till en punkt där någon redan står hamnade i omlopp runt den.
- Kostnad: enheterna sorteras per ruta, så bara grannar jämförs.

### Kapitulation och grottor

- En enhet vars liv når 0 kapitulerar (`surrender`): liv 0, lasten tappas,
  uppgiften blir `flee`. Den väljer närmaste egna grotta som har en ledig
  plats och som den kan gå fram till, och platsen reserveras direkt
  (`cave.reserved`). Finns ingen sådan grotta tas enheten bort på en gång.
- En kapitulerad enhet kan inte anfallas, väljs inte som mål, lyder inga
  kommandon och räknas inte i befolkningen (`populationOf`).
- `resolveSurrenders`: när enheten står stilla intill sin grotta tas den
  bort, reservationen släpps och dess typ läggs i `cave.occupants`. Kom den
  inte fram (vägen blev avskuren) försvinner den i stället.
- Varje grotta rymmer 12 (`CAVE_CONFIG.capacity`); platser = i grottan +
  reserverade.
- Kartgenereringen lägger grottorna sist: 2 per sida, 7–13 rutor från
  sidans startposition, på sidans egen halva, minst 6 rutor isär och 2
  rutor från kartkanten, speglade mellan sidorna. En grotta godkänns bara
  om startplatserna fortfarande är förbundna och grottan går att gå fram
  till från sin sidas start. Terrängen i övrigt är oförändrad för ett givet
  frö jämfört med före fas 7.
- Ingenting får byggas på en grotta eller på rutorna intill
  (`CAVE_CONFIG.noBuildDistance`).

### Raser (fas R0)

En ras är data: `RACES[namn] = { units, buildings, start }` i
`src/data/races.ts`. `units` och `buildings` räknar upp vilka typer ur
`UNIT_DEFS` och `BUILDING_DEFS` som är rasens; `start` är en `StartDef`
(huvudbyggnad, enheter, resurser). Björnarnas start är `START_CONFIG`,
samma objekt som förut. Sedan fas R1a finns `bear` och `tiger`, och
sedan fas R4a `ape`.

- **Varje sida har en ras.** `PlayerState.race` sätts när spelet skapas:
  `createGame` tar `options.races`, en ras per sida i sidornas ordning,
  och en sida som inte nämns får `DEFAULT_RACE`. Rasen är en del av
  tillståndet och därmed av kontrollsumman: två spelare som inte är
  överens om raserna går isär redan på steg 0.
- **Starten läses ur sidans ras** (`placeStartingEntities`, `newPlayer`):
  två sidor kan ha olika huvudbyggnad, enheter och resurser.
- **Huvudbyggnaden** är den byggnad sidans ras börjar med.
  `isMainBuilding` (`src/sim/races.ts`) är det enda stället som avgör
  det; vinstregeln i `collapse` och datorspelarens `mainBuilding` och
  `enemyMainBuilding` frågar den. Ingen kod i `src/sim/` läser
  `START_CONFIG` längre.
- **Datorspelaren väljer bland sin ras byggnader.** Dess sju
  `buildable…`-funktioner letar efter egenskaper som förut (vad som ger
  husrum, vad som tränar soldater, vad som skjuter), men i
  `raceOf(state, sida).buildings` i stället för i hela `BUILDING_DEFS`.
  Vad den tränar följer av vad dess byggnader tränar.
- **Byggmenyn och träningsmenyn har inget eget urval per ras.** De visar
  vad den markerade enheten kan bygga (`UNIT_DEFS[typ].builds`) och vad
  den markerade byggnaden tränar (`BUILDING_DEFS[typ].trains`), som
  förut. Att de listorna håller sig inom rasen kontrolleras i
  `races.test.ts`, så menyn följer rasen utan att känna till den.
- **Bilderna laddas efter matchens raser.** `GameScene` har
  `options.races` (från `main.ts`, i dag alltid två björnar) och ger
  `unitTypesOf(races)` och `buildingTypesOf(races)` till
  `CharacterLibrary` och `BuildingLibrary`, både vid laddning och när
  kopiorna färgas. Vilken bild en typ har står kvar i `CHARACTERS` och
  `BUILDING_ART`, per typ.
- **Stresskörningen** (`stressUnits(antal, läge, raser)`) ger varje sida
  enheter ur dess egen ras.
- **Meddelandet "bygg fler Iden"** slår upp vilken byggnad som ger
  husrum i spelarens ras (`GameSource.getRace()`).

Testerna i `src/sim/races.test.ts` lägger in två påhittade raser i
`RACES` under testet, satta samman av björnarnas enheter och byggnader.
De skrevs när björnarna var ensamma och prövar begreppet utan att bero
på tigrarnas värden.

### Tigrarna och val av klan (fas R1a)

**Data.** Tigrarna är egna typer, inte björnarnas med andra värden:
`UnitType` är `BearUnitType | TigerUnitType` och `BuildingType` är
`BearBuildingType | TigerBuildingType` (`src/data/types.ts`).
`UNIT_DEFS` och `BUILDING_DEFS` sätts ihop av en tabell per ras
(`BEAR_UNITS` + `TIGER_UNITS`, `BEAR_BUILDINGS` + `TIGER_BUILDINGS`).
Varje tigertyp är en kopia av björnarnas motsvarighet med de värden som
skiljer utskrivna, till exempel
`glodklo: { ...BEAR_UNITS.ramkrigare, hp: 70, speed: 2.9, damage: 13, armor: 0, attackCooldown: 1.0 }`.
Det som inte nämns är alltså lika, och `tigers.test.ts` kontrollerar
det fält för fält. Byggnadernas liv är 75 % av björnarnas, utskrivet
som tal. `RACES.tiger` räknar upp typerna och har en egen start
(Glödhov, tre Strövare, samma resurser).

**Ingen logik i `src/sim/` känner till tigrarna.** Allt går efter
typernas egenskaper och sidans ras, som sedan fas R0. Det enda som
ändrades utanför datatabellerna är `UPGRADE_DEFS` (tigrarnas typer står
med i de fem uppgraderingarnas listor) och `testOrders.ts`, där de
skriptade spelarna nu väljer bland sin egen ras typer (`kitOf(ras)`
letar upp bostad, kasern, smedja, åker, kastbana, bytesbod, örtstuga,
mur, soldat och kastare efter egenskap). Fem matcher mellan två
datorspelare som björnar, en stresskörning och två skriptade matcher
ger samma slutsteg och kontrollsumma som före fasen.

**Ritning.** Tabellerna per typ i `src/render/` har fått tigrarnas
rader: `UNIT_VISUALS`, `CHARACTER_VISUALS` (tigrarna är en tiondel
högre), `BUILDING_VISUALS`, `MUZZLE_HEIGHT` (Bambutorn), `THROW_HEIGHT`
(Gnistkastare), `SITE_ACTIVITY` (Fruktlund, Fiskebrygga), `CHARACTERS`
och `BUILDING_ART`. Bara matchens rasers bilder laddas: en match mellan
björnar laddar inga tigerbilder.

**Val av klan.** Det följer banans väg:

- `main.ts` väljer en ras per sida med `chooseRace` (`matchSetup.ts`):
  `?race=` för spelarens egen och `?enemy=` för motståndarens (`bear`,
  `tiger` eller `ape`; fungerar utan `?test=1`), annars det spelaren valde
  senast i fliken (`rememberedRaces`), annars björnar. Efter en omstart
  går spelarens val före adressen, som för banan.
- Startskärmen (`UiScene`) har två knappar, `startRace` och
  `startEnemy`, som bläddrar genom `RACE_NAMES`. Texten överst byggs av
  `goalText(egen, fiende)` (`matchSetup.ts`), som slår upp klanens
  kasern och soldat och fiendens huvudbyggnad efter egenskap, och
  `STRINGS.start.help(mål)`.
- `GameScene.start(nivå, bana, egen, fiende)` sparar valen
  (`rememberRaces`). Är banan och klanerna de som redan är laddade
  börjar matchen direkt; annars laddas sidan om rakt in i den valda
  matchen (`restartGame`). Raser går inte att byta i ett skapat spel:
  starten och bilderna hör till dem.
- `GameSource.getRace()` och `getEnemyRace()` svarar ur
  `options.races`, inte ur tillståndet. Startskärmen frågar innan
  matchen är skapad, och med tillståndet som källa visade den björnar
  fast matchen bakom var mellan tigrar (ett webbläsartest fångade det).

### Aporna (fas R4a)

Aporna är byggda som tigrarna: egna typer (`ApeUnitType`,
`ApeBuildingType`), en tabell per ras (`APE_UNITS`, `APE_BUILDINGS`)
där varje typ är björnarnas motsvarighet med skillnaderna utskrivna, en
rad i `RACES`, och apornas typer i de fem uppgraderingarnas listor.
**Ingen logik i `src/sim/` är ändrad**, och aporna har ingen egen regel
som tigrarnas bakhåll. Det som är apornas ligger i fält som redan
fanns:

- `gatherRate: 1.25` och `carryCapacity: 12` hos Plockaren
  (`ticksPerUnit` ger 16 steg per vara mot Samlarens 20).
- `work.secondsPerUnit` hos Nötlunden (2,0) och Näthyddan (1,3): åker
  och fiske styrs av byggnaden, inte av arbetarens takt.
- `buildTime` och `hp` hos var och en av byggnaderna, utskrivna som tal
  (75 % och 85 % av björnarnas).
- `cost` hos enheterna (80 % av björnarnas).
- `ranged.projectile: 'stone'` hos Slungaren. `ProjectileKind` har fått
  `stone`, och `PROJECTILE_FRAMES` pekar på bilden `stone` i
  landskapsatlasen.

**Ritning.** Tabellerna per typ har fått apornas rader
(`UNIT_VISUALS`, `CHARACTER_VISUALS` med aporna 0,92 av björnarnas
höjd, `BUILDING_VISUALS`, `MUZZLE_HEIGHT`, `THROW_HEIGHT`,
`SITE_ACTIVITY`, `CHARACTERS`, `BUILDING_ART`). Startskärmens knappar
bläddrar genom `RACE_NAMES` och behövde ingen ändring. Markeringspanelens
`decimal` skriver nu två decimaler i stället för en, så att Plockarens
takt visas som 1,25 och inte 1,3; björnarnas och tigrarnas värden (1,
1,2 och 1,4) skrivs som förut.

**Startskärmens layout** (`startScreenLayout`): klanernas rad ligger
mellan texten och banan, två knappar om 216×44 px (minst 140 px breda)
under var sin rubrik (`clanTitles`, 24 px som banans och nivåernas), i
både den staplade och den liggande uppställningen. Titeln är högst en
niondel av skärmens höjd. Funktionen
returnerar `overflow`, hur många pixlar allt är för högt för skärmen med
minsta mellanrum. `UiScene.layoutStartScreen` ritar texten i den största
av `START_SCREEN.textSizes` (16, 15, 14, 13, 12 px) som ger `overflow`
0. De två klannamnen ritas alltid i samma skala.

**Texter.** `STRINGS.races` (klanens och djurets namn),
`STRINGS.commonGender` (byggnader som heter "en", för "bygg en Lya" mot
"bygg ett Ide"), `STRINGS.unitsPlural` (Glödklo → Glödklor) och
`STRINGS.start.ownClanTitle`, `enemyClanTitle`, `clanButton`, `goal`
och `help`.

### Datormotståndaren

- `createGame` tar `options.ai`, en lista över sidor som datorn spelar.
  Standard är `[1]`. En sådan sida får `players[i].ai = { level,
  attackers, waveTicks, towersPlaced, woodSurplus }`.
- **Svårighetsgrader.** `AiState.level` är `easy`, `medium` eller `hard`
  och pekar ut sidans inställningar i `AI_LEVELS` (`src/data/ai.ts`).
  `AI_LEVELS.medium` är `AI_CONFIG`; de andra två är `AI_CONFIG` med
  några värden utbytta. `runAi` slår upp nivån för varje sida och skickar
  dess `AiConfig` till allt den gör; ingen funktion i `ai.ts` läser
  `AI_CONFIG` direkt, utom `waveAt` som förval. Två datorstyrda sidor kan
  alltså spela på olika nivåer i samma match, vilket mätningarna
  använder. `createGame` tar `options.difficulty` (förval
  `DEFAULT_DIFFICULTY`, Medel). `setDifficulty(state, nivå)` i `game.ts`
  byter nivå på alla datorstyrda sidor, men bara innan första steget:
  startskärmen kommer efter att spelet har skapats. Ingen nivå har något
  värde som ger resurser eller rabatt; det finns inget sådant att ställa
  in.
- **Tillväxt** (`sizeWanted`). `AiConfig.growth` är en lista med steg
  `{ after, targetWorkers, maxSoldiers, barracks }`. Från `after`
  sekunder in i matchen gäller stegets antal i stället för nivåns
  `targetWorkers`, `maxSoldiers` och `barracks`. Fler kaserner byggs
  efter Kastbanan, vid basen.
- **Trä som inte används** (`woodWorkersWanted`). Med minst
  `surplus.above` (400) trä i lager sätts `AiState.woodSurplus`, och då
  vill sidan ha andelen `surplus.woodShare` (0,2) av arbetarna på trä i
  stället för `woodShare` (0,4). Vid högst `surplus.below` (150) släcks
  den. `assignIdleWorkers` flyttar sedan arbetare: är fler på trä än
  önskat går de sista till bär nära basen eller en ledig plats på en
  Odling eller i en Fiskehytta (finns ingen plats står de kvar på trä
  tills en Odling är byggd); är färre på trä än önskat, också med dem som
  bygger eller lagar inräknade, går de sista mat-arbetarna till skogen.
- `runAi` körs först i varje steg men gör bara något var 20:e steg (en gång
  per sekund). Allt den gör går via `applyCommand`, och den betalar samma
  kostnader som spelaren.
- Dess enda fördel: krigsdimman gäller inte för en sida med `ai` satt
  (`visibilityAt` och `isEntityVisibleTo` ger alltid synligt). Undantag
  sedan fas R2: en enhet i bakhåll ser den inte heller, se "Bakhåll".
- Varje beslut går igenom samma lista, i den här ordningen:
  1. **Arbetare:** träna en i taget tills den har 10
     (`AI_CONFIG.targetWorkers`; 4 av dem på trä, `woodShare` 0,4).
  2. **Byggen:** ett bygge utan byggare får närmaste lediga arbetare.
     Först bostäder: har den högst `AI_CONFIG.housingMargin` (3) lediga
     platser kvar, räknat med bostäder under uppförande och enheter i kö,
     bygger den ett Ide vid basen, tills platsen når det hårda taket.
     Saknas kasern byggs en vid basen; därefter ett förråd vid närmaste skog.
     Platsen ska ha en ruta fri mark runt om, så att inget stängs in.
     Sist **Odlingar**, innan bären tar slut: har bärsnåren inom
     `AI_CONFIG.fields.berryRadius` (14) rutor från huvudbyggnaden mindre
     än `startWhenFoodLeft` (600) mat kvar vill den ha platser för så stor
     andel av sina mat-arbetare som bären har sjunkit under 600
     (`placesWanted`: alla när bären är slut), högst `max` (30), en
     byggnad i taget. Mat-arbetarna är alla arbetare utom dem den vill ha
     på trä just nu.
     **Fiskehytta före Odling:** finns en plats vid vatten högst
     `AI_CONFIG.fishing.reach` (18) rutor från huvudbyggnaden, mätt från
     hyttans mitt, bygger den en hytta där, högst `fishing.max` (1). En
     hytta räknas som en Odling per fiskare. Platsen ska ge en fiskeplats
     åt varje fiskare (`plannedWorkTiles`).
     **Alla byggplatser ska gå att nå:** någon ruta i eller intill
     fotavtrycket ska vara nåbar från en av sidans arbetare. Annars kunde
     ett bygge bli stående ofärdigt, och eftersom ett ofärdigt bygge går
     före allt annat byggande skulle sidan sluta bygga.
     **Lagning** kommer direkt efter byggena (`repair`). Finns en
     fiendeenhet inom `defendRadius` (12) rutor från huvudbyggnaden tas
     alla lagare av arbetet. Annars: lagare som väntar på trä tas av
     arbetet; sedan väljs den byggnad som redan lagas, eller annars den
     värst skadade med under `AI_CONFIG.repair.below` (0,9) av sitt liv,
     och får upp till `workers` (2) av de närmaste arbetarna som varken
     bygger eller lagar, om sidan har minst `minWood` (20) trä. En lagare
     tas av arbetet med ett `move` till rutan den står på; den blir då
     sysslolös och får nytt arbete i nästa punkt.
  3. **Sysslolösa arbetare** skickas att samla vid källan närmast basen.
     Tre av åtta hålls på trä och resten på mat (`woodShare` 0,375). En
     som ska samla mat tar i första hand bär inom `berryRadius`, sedan en
     ledig fiskeplats eller Odling (kommandot `work`, där maten kommer
     fortast först) och först därefter bär längre bort. En arbetare som
     redan plockar bär utanför `berryRadius` flyttas till en fiskeplats
     eller Odling så snart en är ledig.
  4. **Soldater:** träna en i taget i varje färdig byggnad som tränar
     soldater, upp till 20 tillsammans. Soldater med `ranged` hålls till
     sin andel: en ny tränas bara om det sedan finns minst
     `AI_CONFIG.throwers.soldiersEach` (2) närstridssoldater per kastare,
     räknat med dem som står i kö.
  5. **Försvar:** hemmavarande soldater anfaller fiendeenheter inom 12 rutor
     från huvudbyggnaden.
  6. **Anfallsvåg:** när vågens tidigaste tid är inne och tillräckligt många
     soldater är hemma går vågen mot fiendens huvudbyggnad. Passeras den
     senaste tiden går den med de soldater som finns.
  7. **Soldater i en våg** anfaller fiendesoldater inom sin upptäcktsradie,
     därefter ett fientligt torn som har dem inom sin räckvidd (det
     närmaste), och annars huvudbyggnaden. En soldat med `ranged` räknar
     tornet redan när det är inom dess egen räckvidd plus
     `throwers.towerMargin` (7 + 2 rutor): beslut tas en gång i sekunden
     och den går 2 rutor på den tiden, så den hinner få ordern innan den
     är inne i tornets räckvidd.
- **Genombrott.** I steg 7 prövas först om soldaten kan ta sig dit den
  kan anfalla sitt mål från (`canGetToAttack` med sidans rutnät: en ruta
  intill målet, eller för en kastare en ruta inom räckvidd). Kan den inte
  det blir målet i stället den del av fiendens mur som står först i dess
  väg (`wallInTheWay`: vägen över `buildBreachGrid`, och på den första
  rutan som är stängd i det riktiga rutnätet). När delen har fallit ger
  nästa beslut det ursprungliga målet igen, eller nästa del. Datorspelaren
  bygger inga murar själv.
- **Kastbana.** Har sidan en färdig kasern och ett förråd men ingen
  byggnad som tränar soldater med `ranged`, bygger den en vid basen så
  snart den har råd (`buildableRange`). Kasernen känns igen på att den
  tränar soldater utan `ranged` (`buildableBarracks`).
- **Smedja och forskning.** Efter tornet: har sidan en färdig kasern,
  ingen Smedja och minst `AI_CONFIG.research.whenWood` (200) trä bygger
  den en vid basen. `research` körs före soldatträningen: i en ledig
  Smedja beställs den uppgradering i `order` som sidan har lägst nivå av,
  så snart den har råd. Har den inte råd och minst `saveAbove` (6)
  soldater svarar funktionen att sidan sparar, och då tränas inga
  soldater det beslutet.
- **Torn:** sist bland byggena. Har sidan en färdig kasern, färre än
  `AI_CONFIG.towers.max` (1) torn placerade under matchen
  (`AiState.towersPlaced`; ett torn som faller ersätts inte) och minst
  `whenWood` (150) trä, bygger den ett torn `distance` (6) rutor från
  huvudbyggnadens mitt i riktning mot fiendens huvudbyggnad. Med fler
  torn sprids de `spread` (50) grader isär sett från huvudbyggnaden
  (`towerSpot`).
- Vågorna står i `AI_CONFIG.waves`: 4 soldater vid 4:00–5:30, 6 vid
  7:00–8:30, 8 vid 10:00–11:30. Därefter (`repeat`) kommer en våg var
  120:e sekund: 10 soldater i den första och 2 fler i varje ny
  (`grow`), högst 30 (`maxSize`). `waveAt(index, config)` räknar ut
  vilken våg som helst på en nivå.
- **Byggplats** (`findBuildSite`): den närmaste platsen inom
  `buildSearchRadius` (22) rutor från där byggnaden önskas. Rutorna med
  byggnader räknas ut en gång per sökning (`buildingTiles`).
- AI:n läser vilka byggnader som är kasern och förråd ur `BUILDING_DEFS`
  (tränar soldater, respektive bara avlämningsplats), inte ur namnen.
- Uppmätt: mot en spelare som inte gör något vinner den efter drygt 5
  minuter. Två datorstyrda sidor på Medel avgör en match på
  13,7–24,3 minuter (frö 1–6, 2026-11-16, efter balansändringarna; fem
  av sex inom 10–20 minuter).

### Krigsdimma

- Varje ruta har för varje sida ett av tre lägen: `UNEXPLORED` (0),
  `EXPLORED` (1) eller `VISIBLE` (2).
- `updateVisibility` körs sist i varje steg och när spelet skapas: alla
  synliga rutor blir utforskade, och sedan blir varje ruta synlig vars
  mittpunkt ligger inom synfältet för någon av sidans enheter eller
  byggnader. Terräng skymmer inte.
- Uträkningen görs i två drag. Varje sidas sikt märks först in i en
  lista med ett märke per ruta (`reveal`): för varje rad inom synfältet
  räknas radens första och sista ruta ut, och sträckan däremellan fylls
  på en gång. Sedan skrivs märkena in i vad sidan vet, i ett svep över
  kartan. Resultatet är ruta för ruta detsamma som när varje ruta inom
  synfältet prövades för sig (2,7 ms per steg med 400 enheter blev 0,3).
- Synfält: Samlare 6, Ramkrigare 7, Storide 9, Visthus 5, Krigshall 6, bygge
  under uppförande 2. Enheter mäter från sin rutas mitt, byggnader från
  fotavtryckets mitt. En kapitulerad enhet ser inte åt sin sida.
- `isEntityVisibleTo(state, player, entity)`: egna alltid; andras enheter
  när deras ruta är synlig; andras byggnader när någon av deras rutor är
  synlig. `visibleEntities` ger alla sådana.
- Dimman påverkar spelreglerna på två ställen: ett mål som inte syns kan
  inte anfallas (`isAttackable`), så en anfallare ger upp när målet
  försvinner ur sikte; och `canPlaceBuilding` kräver att sidan har utforskat
  alla rutor i fotavtrycket.
- Vägsökningen bryr sig inte om dimman. Enheter hittar runt hinder som
  spelaren aldrig har sett.
- Med `fogEnabled: false` räknas allt som synligt. Testkartor från
  `testUtils` har dimman av; `createGame` har den på om inget annat sägs.

### Bakhåll (`systems/visibility.ts`, fas R2)

- En ras kan ha `ambush` i `RACES`: `cover` (terrängen den gömmer sig
  intill), `seenWithin` (på hur många rutors håll den ändå syns) och
  `exposedSeconds` (hur länge den som har slagit eller kastat syns).
  Bara tigrarna har det: träd, 3 och 3.
- **Två fält på varje enhet**, 0 för alla enheter av en ras utan
  bakhåll: `exposedTicks` (steg kvar i öppen dager efter ett slag eller
  kast) och `hiddenFrom` (en bit per sida som inte ser enheten). De är
  en del av tillståndet och av kontrollsumman.
- `hideUnits(state)` körs sist i `updateVisibility`, alltså sist i
  varje steg och när spelet skapas. För varje enhet räknas
  `exposedTicks` ner; en enhet av en ras med bakhåll som står intill
  sin terräng (`isInCover`: en av de åtta rutorna runt den), inte har
  kapitulerat och inte är röjd blir gömd för varje annan sida som inte
  har något eget inom `seenWithin` rutor. Det sista avgörs med samma
  `reveal` som synfältet: per sida märks rutorna inom
  `min(synfält, seenWithin)` från varje enhet och byggnad, och enhetens
  ruta slås upp. Märkena görs bara när någon enhet behöver dem, så en
  match mellan björnar betalar en slinga över enheterna och inget mer.
- `exposeUnit(state, unit)` anropas i `strike` och `pursueOrThrow`.
- `isEntityVisibleTo` frågar `isHiddenFrom` **före** genvägen för
  avstängd dimma och för datorspelaren. Allt annat följer av det:
  `isAttackable` (order, soldaters egna val av mål, tornens mål,
  förlorade mål) och vad som ritas och går att markera.
- **Datorspelaren** valde förut mål ur alla fiendens enheter. De två
  ställen där den gör det (`intrudersNear` och fiendens soldater i
  `driveAttackers`) går nu genom `isAttackable`, annars hade den gett order
  som avvisas och blivit stående.
- **I renderingen** håller `EntityView` reda på vilka visade enheter som
  har `hiddenFrom` satt: de ritas med `UI_CONFIG.ambushMark.figureAlpha`
  och får bladet (`drawAmbushMark`). `describeSelection` lägger till "I
  bakhåll" för spelarens egen enhet. Testkroken `getAmbushed()` ger de
  märkta enheternas id, och `getUnitSprite(id)` har fått `shown` och
  `alpha`.

### Händelser

`state.events` talar om för renderingen vad som hände i det senaste steget:
`hit`, `surrender`, `enterCave`, `vanish`, `buildingCollapsed`,
`buildingAttacked`, `repairPaused` (en lagning har stannat för att
träet tog slut), `shot` (en byggnad har skjutit), `projectileHit` (det
som sköts har landat på sitt mål, med plats och skada) och `upgradeDone`
(en sida har arbetat fram en nivå av en uppgradering). `GameScene` kör därför ett steg i taget och läser
händelserna efter varje steg. Simuleringen själv använder dem inte.

### Byggande

- `canPlaceBuilding(state, type, x, y)`: alla rutor i fotavtrycket ska
  ligga på kartan, vara gångbar mark (alltså inte träd, bär, klippa, vatten
  eller grotta), vara fria från byggnader och enheter och inte ligga intill
  en grotta. Kravet på utforskad mark kommer med krigsdimman i fas 8.
- `placeBuilding` nekar i den här ordningen: ingen i listan kan bygga typen
  (`invalid`), ogiltig plats (`invalidPlacement`), för lite resurser
  (`insufficientResources`). Annars dras kostnaden och ett bygge skapas med
  `complete: false` och 10 % av sina HP.
- Bygget blockerar sina rutor direkt. Alla enheter vars väg inte längre går
  att gå får en ny väg till samma mål (`rerouteBlockedUnits`, se
  Vägsökning).
- **Murar (`wall` i `BUILDING_DEFS`).** `'segment'` är en del av en
  palissad, `'gate'` en port. Båda står på en ruta.
  - **`placeLine`** (kommandot `buildLine`) placerar en mur mellan två
    rutor. `planLine` ger linjens rutor (`lineTiles`, högst
    `CONSTRUCTION_CONFIG.maxLineLength`, 30) med vad som hindrar en del
    på var och en: `problem` (samma regler som för andra byggnader) eller
    `standing` (en del av sidans egen mur står redan där). På övriga
    rutor (`placeablePieces`) skapas ett bygge. Priset för alla
    (`lineCost`) dras på en gång; räcker det inte placeras inget. Finns
    ingen ruta att bygga på nekas ordern med den första rutans orsak.
  - Byggarna skickas till den ände som ligger närmast den första av dem.
    När en del av en mur blir klar går varje byggare vidare till närmaste
    ofärdiga del av sin sidas mur inom `wallChainRadius` (30 rutor,
    `nextWallPiece`).
  - **`replaces`**: en byggnadstyp som får ställas där en av sidans egna
    byggnader av en viss typ står. Porten ersätter en palissaddel:
    `footprintProblem` räknar inte delen som hinder, och `placeBuilding`
    tar bort den innan bygget skapas. Inget betalas tillbaka. Eftersom
    porten öppnar en väg för sin sida anropas också `rerouteForOpening`.
- `constructBuildings` räknar för varje bygge de arbetare som har
  bygguppgiften, står stilla och står intill. Takten är `1 + 0,5 · (n − 1)`
  arbetarsteg per steg. Ett Visthus kräver 400 arbetarsteg (20 s för en
  arbetare, 267 steg för två, 200 för tre). HP växer i samma takt från 10 %
  till 100 %.
- När bygget är klart blir arbetarna sysslolösa. En arbetare som inte kan
  ta sig intill bygget ger upp och blir sysslolös.
- Utan arbetare står ett bygge kvar ofärdigt. Det går inte att riva eller
  avbryta.
- Bara färdiga byggnader tar emot resurser och tränar enheter.

### Lagning (`systems/repair.ts`)

- Uppgiften är `RepairTask`: `buildingId`, `place` (rutan intill byggnaden
  där enheten står och arbetar) och `waiting` (sant medan arbetet står
  still för att träet är slut). Bara enhetstyper med `repairs: true` i
  `UNIT_DEFS` tar ordern.
- **Platser.** `orderRepair` ger varje enhet en egen ruta ur
  `freeRepairPlaces`: de öppna rutorna runt fotavtrycket, hörnen
  inräknade, som ingen annan lagare har och ingen annan enhet står på
  eller är på väg till. Enheten tar den närmaste den kan gå till
  (`reachableTiles`). Platsen står i uppgiften och släpps när uppgiften
  tar slut.
- **`repairBuildings`** körs varje steg efter byggandet. De lagare som
  står intill sin byggnad utan väg kvar räknas som dess lag. Laget ger
  `repairPerStep(n)` liv per steg: `REPAIR_CONFIG.hpPerSecond` (6) gånger
  `repairRate(n)`, där den första räknas fullt och varje nästa för
  `workerFalloff` (0,6) av den förra.
- **Betalning.** Träet dras ett i taget medan arbetet pågår. Ett trä
  köper `lifePerWood(type)` liv: byggnadens liv delat med
  `fullRepairCost(type)`, som är `costShare` (0,5) av träet i priset
  (`repairPrice` för en byggnad utan pris, som Storidet). Det som ett trä
  köper utöver stegets arbete väntar i `Building.repairCredit` och används
  först nästa steg, så samma liv betalas aldrig två gånger och lagret
  förblir ett heltal. Krediten ligger kvar på byggnaden om lagningen
  avbryts.
- **Slut på trä.** Kan steget inte betalas ges inget liv, lagarnas
  `waiting` sätts, och händelsen `repairPaused` läggs en gång, när laget
  går från att arbeta till att vänta. När trä finns igen fortsätter
  arbetet av sig självt.
- **Slut.** När byggnaden är hel blir lagarna sysslolösa; har byggnaden
  `work` börjar de arbeta där (`startWorking`). Försvinner byggnaden, blir
  den hel av någon annan eller kan enheten inte ta sig intill den blir
  enheten sysslolös. En ny order (t.ex. `move`) avbryter; inget betalas
  tillbaka.
- Liv räknas i bråkdelar under lagningen, som under ett bygge.
  Jämförelser görs med en marginal på 1e-9, eftersom 0,3 liv per steg
  inte går jämnt upp i flyttal.
- `costToMend(building)` är vad det kostar att göra byggnaden hel härifrån,
  och `nearestDamaged(entities, player, to)` den skadade egna byggnad som
  ligger närmast en punkt. Knappen "Laga" använder båda.

### Resurser och insamling

- Träd ger trä (100 per källa) och bärsnår ger mat (150 per källa).
  `takeFromSource` minskar källan; vid 0 blir rutan gräs och därmed gångbar.
- Lagret (`players[i].resources`) ökar först när lasten lämnas av.
- `gatherResources` kör varje samlande enhet genom tre faser:
  1. `toSource`: gå till sin arbetsplats vid källan. Väl framme börjar
     arbetet.
  2. `gathering`: en enhet resurs var 20:e steg (1 per sekund) tills
     enheten bär 10.
  3. `toDropoff`: gå till sidans närmaste avlämningsbyggnad (räknat i
     rutor fågelvägen) och lämna av intill den. Sedan tillbaka till
     arbetsplatsen.
- En enhet kan byta fas flera gånger i samma steg. Står den på en
  arbetsplats intill Storiden tar ett varv därför exakt 200 steg.
- **Arbetsplatser.** Varje källa har högst
  `GATHER_CONFIG.placesPerSource` (4) arbetsplatser: de öppna rutorna runt
  den, i fast ordning (först de fyra som delar sida med källan, sedan
  hörnen). `workPlaces` räknar ut dem ur marken, så de är desamma så länge
  marken runt källan inte ändras. Ett träd inne i en skog har färre, eller
  inga.
- **En arbetare per plats.** Platsen står i uppgiften (`GatherTask.place`).
  En plats är upptagen om en annan samlande enhet har den, oavsett fas:
  arbetaren behåller sin plats medan den bär hem lasten och går tillbaka
  till samma ruta. Platsen släpps när uppgiften tar slut eller byts.
  Eftersom en plats är en ruta kan två arbetare aldrig stå på samma, även
  när två källor delar en granne.
- **Vilken källa:** den närmaste av rätt slag inom 8 rutor som har en ledig
  plats arbetaren kan gå till. En order på en full källa skickar alltså
  resten av gruppen till närmaste liknande källa med plats. Finns ingen
  alls händer inget med de enheterna.
- **När källan tar slut:** enheten släpper sin plats och söker på samma
  sätt, räknat från sig själv. Finns ingen lämnar den av det den bär och
  blir sedan sysslolös.
- Byter enheten resursslag tappas den gamla lasten. Saknar sidan
  avlämningsbyggnad blir enheten sysslolös med lasten kvar.
- **Vad lasten är** står i `Unit.carryLoad` (`LoadKind`: `wood`,
  `berries`, `fish`, `grain`, eller `null` när enheten inget bär). Det
  sätts när en enhet resurs läggs i lasten: källans slag på kartan
  (`RESOURCE_DEFS[...].load`) eller byggnadens (`WorkDef.load`). Bär,
  fisk och säd är alla mat i lagret, så resursslaget räcker inte för att
  rita rätt last. Fältet nollställs när lasten lämnas av, tappas eller
  enheten kapitulerar. Det påverkar inga regler.
- Vägrutnätet byggs högst en gång per steg och byggs om när en källa töms.
- **Byggnader som källa (Odlingen och Fiskehyttan).** En byggnad med
  `work` i `BUILDING_DEFS` (`resource`, `workers`, `secondsPerUnit`,
  `places`, `reach`, `deliverTo`) ger sin resurs utan att ta slut. Arbetet är samma `GatherTask` med samma tre faser;
  skillnaden är `siteId`, byggnadens id. Då är `node` och `place` båda den
  ruta i byggnaden där arbetaren står.
  - `workTiles(state, grid, building, canReach?)` ger arbetsrutorna, så
    många som `work.workers`. Med `places: 'inside'` (Odlingen) är det
    fotavtryckets rutor i fast ordning med början i det bortre hörnet
    `(x, y)`. Med `places: 'shore'` (Fiskehyttan) är det de öppna
    strandrutorna närmast byggnaden, högst `reach` rutor bort
    (`shorePlaces`): en strandruta är en öppen ruta med vatten på någon
    av sina fyra sidor. Ordningen är närmast först, och lika avstånd
    avgörs av rutornas ordning, så resultatet är alltid detsamma.
  - **Platsen måste gå att nå.** Med `canReach` (från `reachableTiles`)
    räknas bara rutor som enheten kan gå till. En strandremsa instängd av
    träd, klippor eller hyttan själv är ingen fiskeplats. `freeWorkSite`
    räknar alltid så, från enhetens egen ruta.
  - **En plats är en ruta**, vem den än hör till: upptagna platser räknas
    över alla samlande enheter (`takenPlaces`), så två hyttor som når
    samma strand delar på platserna. Dessutom tar en byggnad aldrig fler
    än `work.workers`.
  - `plannedWorkTiles(state, type, corner, from)` svarar på vad en
    byggnad *skulle* ge om den stod på en plats, med byggnaden själv
    räknad som hinder. Byggplaceringen visar det, och datorspelaren
    väljer plats efter det.
  - **Avlämning.** Med `deliverTo: 'nearest'` bärs lasten till sidans
    närmaste avlämningsbyggnad. Med `deliverTo: 'here'` bärs den till
    byggnaden själv och ingen annanstans: fisk till hyttan, även om ett
    förråd står närmare. Hyttan har `dropoff: false` och tar alltså inte
    emot bär eller trä.
  - `workFocus(state, unit, building)` är punkten arbetaren ser på:
    vattenrutan den fiskar i, eller åkerns mitt.
  - `workersAt` ger dem som arbetar vid en byggnad, oavsett fas: en
    arbetare behåller sin ruta medan den bär hem lasten.
  - `workPlacesOf(state, grid, building)` ger en stående byggnads
    arbetsplatser: de som dess arbetare har, och därtill de lediga som går
    att nå från öppen mark intill byggnaden, upp till `work.workers`.
    Ritningen använder den för att märka ut fiskeplatserna.
  - **Kommer arbetaren inte fram till sin plats** (någon står i vägen,
    eller den har knuffats undan) försöker `retarget` först samma byggnad
    igen, med vilken ledig plats som helst, innan den söker en annan
    byggnad eller en källa på kartan.
  - `startWorking(state, grid, unit, building)` ger enheten en ledig ruta
    på den önskade byggnaden, annars på sidans närmaste byggnad av samma
    typ med ledig ruta inom `GATHER_CONFIG.searchRadius`. Finns ingen
    svarar den `false` och enheten behåller sin uppgift. Regeln **en
    Samlare per Odling** är alltså `work.workers = 1`.
  - Takten är `ticksPerUnit(unit, site)`: `secondsPerUnit` delat med
    enhetens `gatherRate` (Odlingen: 50 steg per mat). `takeFromSource`
    anropas inte, så källan minskar aldrig.
  - Den som bygger klart en byggnad med `work` börjar arbeta där
    (`constructBuildings`). Rivs byggnaden söker arbetaren en annan ledig
    av samma typ och annars närmaste källa på kartan av samma resurs
    (`retarget`).

### Slump

`rng.ts` är mulberry32 med hela tillståndet i ett tal i `GameState`.
`nextFloat`, `nextInt` och `pick` tar generatorn som argument. All slump i
`sim/` ska gå den vägen.

Slumpen används bara när spelet skapas (kartan och startplatserna).
Under en match drar simuleringen inga slumptal alls.

### Determinism (`determinism.test.ts`, undersökt 2026-11-16)

Inför multiplayer via lockstep, där bara order skickas mellan spelarna,
måste samma frö och samma order ge samma spel i varje steg.

- **Testet** spelar in en matchs order och spelar upp dem i två spel
  samtidigt, och jämför en kontrollsumma av hela spelläget efter varje
  steg. Ordern kommer dels från två datorspelare (fångade på väg in i
  `applyCommand`), dels från två skriptade spelare som ger alla tolv
  slag av order, också sådana som avvisas. Det ena uppspelade spelet
  sparas och laddas som JSON var tionde sekund och får samma frågor som
  bilden ställer (`lookAround`); det andra spelas rakt igenom.
  Uppspelningen jämförs också med den inspelade matchen, och varje order
  ska ge samma svar som när den spelades in.
- **Kontrollsumman** (`checksum` i `src/sim/checksum.ts`) går igenom hela spelläget och
  tar med varje tal bit för bit, så att en skillnad i sista decimalen
  syns. Vid en skillnad säger `firstDifference` var.
- Testet är skalbart: `DETERMINISM_SEEDS=1,2,3` och
  `DETERMINISM_MINUTES=40`. Förvalt är två frön och åtta minuter.
- **Risker mellan webbläsarmotorer, åtgärdade i fas M0 (2026-11-17).**
  Simuleringen använde `Math.hypot` (i `tileDistance`, `moveUnit`,
  `separateUnits`, `shootFromBuildings` och `gathering.ts`), `Math.sin`
  och `Math.cos` (i `separateUnits`, för två enheter på exakt samma
  punkt), `Math.atan2`, `sin` och `cos` i datorspelarens `towerSpot`, och
  potensoperatorn `**` i `nearestReachable`. Standarden bestämmer inte
  deras sista decimal. I V8 ger `Math.hypot(a, b)` ett annat tal än
  `Math.sqrt(a * a + b * b)` för 38 % av två miljoner slumpade par,
  vilket visar att resultatet beror på hur motorn räknar.
  - Nu räknar simuleringen med `length`, `sin` och `cos` ur
    `src/sim/math.ts`. De använder bara de fyra räknesätten, `Math.sqrt`
    och rest (`%`), som standarden bestämmer exakt. Sinus och cosinus
    förs till inom ett kvarts varv och summeras ur sin potensserie
    (tolv led, omkring femton siffrors noggrannhet).
  - `towerSpot` tar inte längre någon vinkel av riktningen mot fienden:
    den normerar riktningen och vrider den med `cos` och `sin` av
    tornets andel av spridningen.
  - **En lintregel håller dem borta.** I `src/sim/` (utom testerna) är
    `Math.hypot`, `sin`, `cos`, `tan`, `atan2` och de andra
    transcendenta funktionerna, `**`, `Date` och `performance`
    förbjudna (`eslint.config.js`). Regeln hittade `**` i
    `nearestReachable`, som min genomläsning hade missat.
  - **Tre motorer jämförs i CI** (`tests/e2e/determinism.spec.ts`):
    varje webbläsare spelar tre matcher bakom startskärmen, med
    `advance`, och ger `getChecksum()` efter varje spelsekund. Testet
    spelar samma match i Node och jämför. Playwright kör alla tester i
    Chromium och, med `E2E_ALL_BROWSERS=1`, det här testet också i
    Firefox och WebKit.
- **Det som inte går genom order:** `createGame` med sina val (frö,
  dimma, datorspelare, svårighetsgrad, extra enheter), `setDifficulty`
  före första steget, och testgränssnittets `spawnUnit` och `setLife`.
  Allt annat som ändrar spelläget under en match är `applyCommand` och
  `tick`. Sedan fas M1 når spelarens order `applyCommand` bara genom
  `lockstep.ts`.

### Kartgenerering (`generateMap`)

1. Startplatserna kontrolleras: exakt två, punktspeglade, minst
   `startResourceRadius` från kartkanten.
2. Garanterade startresurser läggs i ringen mellan `startClearRadius` (4)
   och `startResourceRadius` (8) runt startplatsen: 6 bärsnår och 14 träd.
3. **Startdammen** (`MAP_GEN_CONFIG.startWater`): en damm på 9 rutor växer
   fram ur en ruta 9–11 rutor från startplatsen och kommer aldrig närmare
   den än 7. Runt dammen hålls 2 rutor mark öppna (`keepOpen`): där läggs
   varken slumpade fläckar eller grottor, så att stranden går att nå och
   bygga på.
4. Slumpade sjöar, klippor, skogar och bärsnår växer fram som oregelbundna
   fläckar, en kantgranne i taget. Sjöar och klippor håller minst 10 rutor
   från startplatserna, skog och bär minst 4.
5. Varje ruta som sätts speglas genom kartans mitt, så kartan blir
   punktsymmetrisk. Det är det som gör starten lika för båda: allt den ena
   sidan har, har den andra på samma avstånd.
6. Kartan godkänns bara om startplatserna är förbundna med gångbar mark
   (`isReachable`, kantgrannar) och om `hasFishingSite` hittar en plats
   för en Fiskehytta med alla sina fiskeplatser inom
   `startWater.siteDistance` (13) rutor från startplatsen, dit en enhet
   kan gå från basen. Annars görs ett nytt försök, högst 20. Därefter
   används en karta med enbart startresurserna och startdammen.

`fishingSites(map, start, water)` räknar upp sådana platser med samma
regler som spelet har för hyttan: fotavtrycket öppet och intill vatten,
och fiskeplatserna öppna strandrutor inom hyttans räckvidd. Hyttans mått
kommer ur `BUILDING_DEFS.fiskehytta` via `MAP_GEN_CONFIG.startWater.site`;
`mapgen.ts` läser inte byggnadsdata själv. Ges ingen `startWater` (som i
äldre tester) hoppas steg 3 och kravet i steg 6 över.

Alla tal ligger i `MAP_GEN_CONFIG`. Antal fläckar anges per karthalva.

**Banor (fas B1).** `generateMap` vet inget om banor: den får sina
värden som argument. En bana är en uppsättning sådana värden i
`MAPS` (`src/data/maps.ts`): `MAP_GEN_CONFIG` med andra tal för skogar,
bärsnår, klippor och sjöar. `MAPS.granheden` *är* `MAP_GEN_CONFIG`, samma
objekt, så varje frö ger på Granheden den karta det alltid har gett.
`createGame(seed, size, MAPS[bana], …)` är allt som behövs för att spela
en bana; simuleringen har ingen uppgift om vilken bana den spelar.
Startplatser, startresurser, startdamm och grottor är desamma på alla
banor.

`src/sim/map/fairStart.test.ts` prövar 40 frön **på varje bana**: båda
sidor har hyttplats, träd och bär, och exakt lika mycket av varje inom 8,
12, 16 och 24 rutor. `src/sim/map/maps.test.ts` prövar vad banorna är:
att generatorn hittar en karta för alla 40 frön (aldrig reservkartan med
bara startresurser), att det går att gå mellan baserna, och att
Vindstäppen har mindre än hälften av Granhedens träd, Bärnstensdjungeln
nästan dubbelt och Dimsjöarna över fem gånger vattnet.

## Rendering (`src/render/`)

- **`GameScene`** äger speltillståndet. `create()` skapar spelet med
  `createGame(seed)`, bygger vyerna och styrningen och centrerar kameran på
  spelarens Storide. `update()` gör i tur och ordning: mäter verklig tid
  sedan förra bildrutan (högst 100 ms), kör de simuleringssteg som tiden
  räcker till, uppdaterar kameran, rensar markeringen från borttagna
  entiteter och ritar om enheter och markeringar.
  - Stegen körs ett i taget (`runSteps`), och efter varje steg hanteras
    simuleringens händelser: träff → blink och utfall, anfallen egen byggnad
    → varningstext (3 s, högst en gång per 10 s speltid), raserad byggnad i
    bild → skärmskakning (150 ms, 4 px).
  - När någon har vunnit visas slutskärmen och alla klick på kartan
    blockeras. "Spela igen" laddar om sidan. En markering i webbläsarens
    sessionslagring (`session.ts`) gör att den omladdade sidan hoppar över
    startskärmen.
  - **Frö och bana väljs i `main.ts`, innan spelet skapas**
    (`matchSetup.ts`). Fröet: det som "Samma karta" bad om
    (`restartGame(seed)` lägger det i sessionslagringen och
    `takeSeedRequest` tar ut det, en gång), annars `?seed=N`, annars i
    testläge standardfröet 1, annars ett lottat mellan 1 och 99 999
    (`Math.random`, utanför simuleringen). "Spela igen" ber inte om något
    frö och ger därför en ny karta, utom när adressen har `?seed=N`.
    Banan: `?map=`, annars den spelaren valde senast i fliken, annars
    Granheden; efter en omstart går spelarens val före adressen.
  - **Banan väljs på startskärmen**, men spelet är redan skapat när den
    visas, eftersom kartan syns bakom. `GameScene.start(nivå, bana)`
    sparar båda valen. Är banan den som redan är laddad börjar matchen
    direkt. Annars laddas sidan om (`restartGame`), rakt in i en match på
    den valda banan utan startskärm. En bana går inte att byta i ett
    skapat spel som nivån gör: kartan är det spelet består av.
  - **Svårighetsgraden** väljs på startskärmen. `GameScene.start(nivå)`
    anropar `setDifficulty` på spelets tillstånd, som redan är skapat,
    och sparar nivån i sessionslagringen (`rememberLevel`). `main.ts`
    läser den vid nästa sidladdning: efter "Spela igen" spelas samma
    nivå, och startskärmen visar den som vald.
  - Bakom startskärmen står matchen still: inga simuleringssteg körs,
    kameran går inte att flytta och alla tryck på kartan blockeras
    (`started` är falsk tills `start()` anropas).
  - Tangenten H och knappen "Bas" centrerar kameran på spelarens
    startplats (`jumpToBase`).
- **`UiScene`** ligger ovanpå `GameScene` med egen kamera, så att
  gränssnittet står still när kartan rullar. Den hämtar sitt innehåll från
  `GameScene` via gränssnittet `HudSource`.
  - Resursraden längs överkanten visar mat, trä och befolkning som
    upptagen plats mot plats (`3/5` vid start). Enheter i kö räknas med i
    det första talet.
  - Nekas en träningsorder för att platsen är full blir befolkningstalet
    rött i 2,5 sekunder (`UI_CONFIG.noticeMs`), och ett meddelande visas
    lika länge mitt under resursraden, 30 px under varningstextens plats:
    "Ingen plats – bygg ett Ide" eller "Befolkningstaket 200 är nått".
  - Markeringspanelen ligger nere till vänster och syns bara när något är
    markerat. För en egen enhet visas även vad den gör, t.ex.
    `Liv 40/40 · Samlar mat 7/10`, `Liv 40/40 · Bygger Visthus` eller
    `Liv 100/100 · Anfaller`. Ett bygge visar `Liv 130/400 · Byggs 25 %`,
    och en kapitulerad enhet `Liv 0/40 · Har kapitulerat`.
  - Kommandopanelen ligger bredvid markeringspanelen, eller ovanför den på
    smala skärmar. Den har två lägen:
    - En färdig egen byggnad som kan träna enheter: en träningsknapp per
      enhetstyp (namn och kostnad), fem köplatser och en förloppsstapel för
      den första i kön. Klick på en fylld köplats avbryter den enheten.
    - Egna enheter som kan bygga: en byggknapp per byggnadstyp (namn och
      kostnad), utan kö.
  - Panelens innehåll (`describeCommandPanel`), placering
    (`commandPanelLayout`) och klickträffar (`commandPanelHit`) är rena
    funktioner. `UiScene` lyssnar själv på klick och jämför mot placeringen;
    den har inga interaktiva Phaser-objekt.
  - Nekas en träningsorder blinkar den siffra i resursraden som förklarar
    varför rött i 300 ms: resursen som saknas, eller befolkningen vid fullt
    tak. Blinkningen räknas i verklig tid.
  - Knapptryckningar går via `HudSource.activateButton` och
    `HudSource.cancelQueuedUnit`. `GameScene` gör om en träningsknapp till
    ett kommando. En byggknapp startar byggplaceringen, om spelaren har råd;
    annars blinkar resurssiffran.
  - **Blinkningens tid börjar när den först visas.** En tryckning
    hanteras mellan två bildrutor. `showRefusal` lägger därför
    blinkningen i `flashPending`, och nästa `update` sätter sluttiden från
    sin egen tid. Räknad från bildrutan före tryckningen kunde en
    blinkning på 300 ms vara slut innan en långsam bildruta hade ritat
    den.
  - Under resursradens högra ände ligger en rad knappar, 110×44 px:
    "Bas" (alltid) och till vänster om den "Avmarkera" (när något är
    markerat) eller "Avbryt" (medan en byggnad placeras, och avbryter då
    bara placeringen). Vilka knappar som visas bestämmer
    `HudSource.getHudButtons`; tryck går via `pressHudButton`.
  - Varningstexten ("Din bas anfalls!") visas mitt under resursraden. På
    skärmar smalare än 700 px flyttas den ned under knapparna (`alertTop`).
  - **Byggmenyns flikar.** Varje byggnad har en `menu` i `BUILDING_DEFS`
    (`economy` eller `defence`, ordningen står i `BUILD_MENUS`).
    `describeCommandPanel(entities, selected, player, menu)` ger
    knapparna för den flik som efterfrågas och `tabs` (flikarna med den
    aktiva utpekad). Flikar visas bara när det markeringen kan bygga
    ligger under mer än en; knappen "Laga" läggs sist under varje flik.
    Vilken flik som visas är gränssnittets sak och ligger i
    `GameScene.buildMenu`, inte i speltillståndet; den ändras med
    `selectCommandTab` och ligger kvar när markeringen byts.
    `commandPanelLayout(..., tabCount)` lägger flikarna i en rad överst i
    panelen (108×40 px var) och knapparna under, och `commandPanelHit`
    skiljer ett tryck på en flik (`tab`) från ett på en knapp.
  - Kommandopanelens knappar har tre rader: vad knappen gör, kostnaden
    och en kort beskrivning (`STRINGS.buildingInfo`, `STRINGS.unitInfo`).
    En knapp är 160 × 64 px. Panelen är så bred som en rad med alla
    knappar kräver, om skärmen har plats. Annars krymper knapparna, dock
    aldrig under 136 px, och de som inte ryms fortsätter på nästa rad
    (fyra byggknappar blir 2 × 2 på en 390 px bred skärm). Kön läggs på en
    egen rad under knapparna när en rad inte räcker. Panelens underkant
    ligger i linje med markeringspanelens när den står bredvid.
  - Startskärmen tonar ned spelet och visar titel, en kort beskrivning av
    mål och kontroller, tre knappar för svårighetsgraden under rubriken
    "Svårighetsgrad", och knappen "Starta". Texten radbryts efter
    skärmens bredd, och knapparna placeras under texten hur många rader
    den än blir (`startScreenLayout`). Den valda nivån är blå med vit
    kant, som den öppna fliken i byggmenyn; ett tryck på en nivå väljer
    den utan att starta. Nivåknapparna är 112×44 px, smalare på en skärm
    under 384 px. **Banan** är en enda knapp, 200×44 px, mellan texten och
    nivåerna: den visar den valda banans namn ("Vindstäppen ›") under en
    rad som säger vad banan är ("Bana: öppet, ont om trä"), och ett tryck
    går vidare till nästa bana, runt till den första. **På en skärm som
    är för låg** för att stapla allt (en telefon i liggande läge) står
    bana, nivåer och "Starta" på en rad, med nivåerna 90 px och "Starta"
    120 px breda om raden annars inte får plats (under 824 px bredd).
    Får varken stapeln eller raden plats (en liten telefon i stående
    läge) staplas delarna med mindre mellanrum: ned till 8 px i stället
    för 20.
  - **Ett tryck som gränssnittet agerar på når aldrig kartan.** `UiScene`
    ligger överst och får trycket först. När den agerar på det anropar den
    `input.stopPropagation()`, så att `GameScene` aldrig ser det. Att bara
    fråga "ligger trycket på gränssnittet?" efteråt räcker inte: trycket
    kan ha tagit bort knappen (t.ex. "Avmarkera" eller "Starta"), och
    spelscenen skulle då ta det för ett tryck på marken.
  - Slutskärmen tonar ned spelet och visar "Seger" eller "Nederlag",
    en rad med banan och kartans nummer ("Vindstäppen · karta 48213"),
    knappen "Spela igen" och under den knappen "Samma karta" (200×52 px
    båda). Medan den visas reagerar bara de två knapparna.
  - Klick på resursraden eller en panel når inte kartan.
- **`EntityView`** håller en bild per entitet och synkar mot
  `state.entities` varje bildruta (skapar nya, tar bort försvunna).
  - Enheter ritas mellan `prev` och aktuellt läge med
    `alpha = ackumulerad tid / steglängd`, så rörelsen blir mjuk i alla
    bildfrekvenser.
  - Enheter ritas som figurer (se "Figurer" nedan). En enhetstyp utan
    figur blir en cirkel eller fyrkant i lagfärg. Byggnader ritas från
    bilder (se "Byggnader i spelet" nedan); en byggnadstyp utan bilder
    blir ett block med en bokstav. Spelaren är blå, motståndaren röd.
  - Djup = skärmhöjden för enhetens markpunkt respektive byggnadens mitt,
    samma regel som träden i `MapView`.
  - Markerade enheter får en grön ellips på marken, markerade byggnader en
    grön kontur runt fotavtrycket.
  - En byggnad under uppförande visar sitt byggstadium. Ett platshållar-
    block är i stället genomskinligt (35 %) och blir solitt i takt med
    bygget, med bokstaven V för Visthus och K för Krigshall.
  - En enhet som bär något får en liten fyrkant uppe till höger: röd för
    mat, brun för trä.
  - Livstapel ovanför skadade enheter och färdiga byggnader: grön över
    50 %, gul över 25 %, röd annars.
  - Träff: målet ritas helvitt i 80 ms, och anfallaren gör ett utfall på
    4 px mot målet i 100 ms.
  - En kapitulerad enhet bär en vit flagga och har ingen livstapel.
  - En enhet som lämnar kartan (går in i en grotta eller försvinner) tonas
    bort på 300 ms där den stod. En raserad byggnad tas bort direkt.
- **`CaveView`** ritar varje grotta med bilden `cave` ur miljöns atlas: en
  klippa med mörk öppning och en vimpel i ägarens färg, med antalet djur
  ovanför, t.ex. `3/12`. Grottan ritas
  när spelaren har utforskat dess ruta. Antalet visas alltid för egna
  grottor, och för andras bara medan de är i sikte.
- **Smedjan i gränssnittet.**
  - `describeCommandPanel(..., menu, levels)` ger för en färdig egen
    byggnad med `researches` en knapp per uppgradering
    (`researchPanel`): nästa nivå med pris och vad den ger, nedtonad med
    "Pågår" medan en nivå av den ligger i någon av sidans köer och med
    "Fullt utvecklad" efter sista nivån. En uppgradering med en enda
    nivå heter bara sitt namn (`upgradeLabel`), och en för byggnader
    beskrivs med delarna i `STRINGS.fortifyInfo`. En rad som är bredare
    än knappen ritas mindre (`fitScale`, som minst 0,75). Kön visas som
    för träning, med två bokstäver per uppgradering ur
    `STRINGS.upgradeMarks` ("Va", "Ru", "Ve", "Mu", "To"), och `queueOf`
    säger om kön håller enheter eller uppgraderingar, så att ett tryck på
    en plats ger `cancelTrain` eller `cancelResearch`.
  - `EntityView` ritar en stapel över en byggnad som arbetar fram något
    (`WORK_BAR`: 44×4 px, 8 px över livstapelns plats), med en prick per
    uppgradering som väntar. Bara byggnader som tillhör betraktaren får
    stapeln.
  - Markeringspanelen har en tredje rad (`describeStats`): en egen
    enhets skada och rustning, eller en Samlares fart och rustning, med
    uppgraderingarna inräknade och tillägget inom parentes. Panelen är
    därför 84 px hög i stället för 64.
  - Händelsen `upgradeDone` för spelarens sida ger meddelandet "Vapen I
    är klar" (`UiScene.showMessage`).
- **`ProjectileView`** ritar `state.projectiles` med bilden för sitt slag
  (`PROJECTILE_FRAMES`: `arrow` eller `javelin`) ur miljöns atlas, i
  skyttens lagfärg (pilens fjädrar och spjutets bindning är maskade).
  Höjden den släpps från är tornets `MUZZLE_HEIGHT` eller kastarens
  `THROW_HEIGHT` (34 px), och sparas när projektilen först ritas, så att
  banan inte ändras om skytten försvinner. Den landar i brösthöjd på en
  enhet och på `landHeight` på en byggnad: halva den höjd ett klick
  träffar byggnaden på (`buildingHitShare` 0,5). Banan räknas
  av rena funktioner i `effects/projectiles.ts`:
  - `projectilePose(start, at, target, muzzlePx, tile)`: markpunkten är
    projektilens interpolerade plats; höjden över marken går från
    `MUZZLE_HEIGHT` (tornets plattform, 72 px) till
    `UI_CONFIG.projectile.targetHeightPx` (14) med en båge ovanpå
    (`arcPxPerTile` 4 px per ruta den ska flyga). Bilden vrids åt det håll
    banan går just där.
  - Pilar över rutor spelaren inte ser ritas inte.
  - `showHit` (vid händelsen `projectileHit`, om rutan syns) visar bilden
    `hit` på målet i `hitMs` (220 ms): den växer från 0,7 till 1,6 gånger
    sin storlek och tonas bort (`hitBurstAt`). Bildens mittpunkt sätts på
    det som är kvar efter beskärningen, inte på den obeskurna bildrutan.
    Samtidigt blinkar målet vitt (`EntityView.flash`).
  - Pilarna ritas på djup 800 000: över tak och träd, under livstaplar.
- **Räckviddsring.** Ett markerat eget färdigt torn, och ett torn som
  placeras, får en gul ellips på marken: `groundCircle(range, tile)` ger
  halvaxlarna för en cirkel på marken sedd ur spelets vinkel
  (`UI_CONFIG.rangeRing`). Markeringspanelen visar "Skada 9 · Räckvidd 6"
  för egna torn (`describeSelection`). Sedan fas F2 väljer `reachRing`
  (`visuals.ts`) ringen för både markering och placering: en byggnad
  som skjuter får den gula, en som läker en grön
  (`UI_CONFIG.healRing`) med läkningens räckvidd.
- **Läkningens kors (fas F2).** `EntityView.update` frågar `healingOf`
  för varje synlig enhet, om det finns någon färdig läkande byggnad
  alls, och ritar ett grönt kors (`UI_CONFIG.healMark`: 9 px, 3 px
  tjockt, 8 px över livstapeln, med mörk kant) över dem som får liv
  just nu. Vyn läser samma funktion som simuleringen, så korset visas
  precis så länge enheten läks. `describeHealed` ger id:na till
  testerna.
- **Bytesknapparna (fas F2).** `describeCommandPanel` ger för en egen
  färdig byggnad med `trades` en knapp per par av resurser, med
  åtgärden `{ kind: 'trade', pay, receive }`; `GameScene.activateButton`
  ger kommandot `trade`. Knapparna gråas inte ut när råden saknas: ett
  nekat byte blinkar resursen röd, som en nekad träning.
- **`DamageView`** ritar skadan på färdiga byggnader i sikte, med bilder
  ur miljöns atlas. `EntityView` anropar den för varje sådan byggnad och
  varje bildruta (`begin`, `show`, `end`); det som inte visades en
  bildruta tas bort. Allt som avgör utseendet är rena funktioner i
  `effects/damage.ts` med mått ur `UI_CONFIG.damage`:
  - `damageLevel(hp, maxHp, complete)`: `smoke` under 50 % liv, `fire`
    under 25 %. Ett bygge under uppförande visar ingenting, fast det har
    lite liv.
  - `damageSources(id, side, roofHeight, tile)`: en plats per ruta av
    byggnadens sida, utspridda över taket (inom 60 % av fotavtrycket och
    30–55 % av vägen upp till taknocken). Platserna beror på byggnadens
    id, så två hus ryker inte likadant, men samma hus alltid likadant.
  - `puffAt(now, source, index)`: tre puffar per plats följer varandra
    med jämna mellanrum. En puff stiger 44 px på 2,2 s, driver 8 px åt
    höger, växer från 0,7 till 1,5 gånger sin bild och tunnas ut.
    Rörelsen räknas ur klockan, utan tweens eller partikelsystem: 6–9
    bilder per skadad byggnad.
  - `flameFrameAt(now, source)`: eldens fyra bilder växlar var 110:e ms.
  Rök och eld ritas på byggnadens djup plus en halv pixel, alltså framför
  huset men bakom enheter som står framför det.
- **Lagning i gränssnittet.**
  - Högerklick eller tryck på en egen skadad färdig byggnad med lagare
    markerade ger kommandot `repair` (`SelectionController.giveOrder`,
    före "arbeta här": en skadad Odling lagas först).
  - `SelectionController.repairTarget` är byggnaden under musen som ett
    högerklick skulle laga. `GameScene.updatePointer` byter då spelytans
    markör till hammaren: `SceneryLibrary.pointer` gör en CSS-markör av
    atlasens bild `icon_repair` med spetsen vid hammarhuvudet.
  - Knappen "Laga" läggs sist i menyn för en markering med lagare
    (`describeCommandPanel`). Den pekar ut närmaste skadade byggnad
    (`nearestDamaged`, räknat från den första lagaren) och visar
    `costToMend`. Utan skadad byggnad har den `disabled` och ritas med
    45 % täckning.
  - Händelsen `repairPaused` för spelarens sida ger meddelandet under
    resursraden och röd träsiffra i `UI_CONFIG.noticeMs` (2,5 s)
    (`UiScene.showRepairPaused`).
  - En lagare som arbetar spelar `hammer` vänd mot byggnadens mitt; en
    som väntar på trä står still (`activityOf`).
- **`FogView`** ritar dimman som en mörk romb per ruta, på djup över allt på
  kartan men under livstaplar och andra markeringar: heltäckande över
  outforskade rutor, 50 % genomskinlig över utforskade, ingenting över
  synliga. Bara rutor som har ändrats ritas om. Romberna överlappar en pixel
  så att rutnätet inte lyser igenom i skarvarna. Vyn skapas inte när dimman
  är av.
- **Det spelaren inte ser ritas inte:** `EntityView` döljer andras enheter
  och byggnader utanför synliga rutor, med livstaplar och flaggor.
  `MapView` döljer träd, bärsnår och klippor på outforskade rutor, eftersom
  de är högre än en ruta och annars sticker upp ur dimman.
- **`PlacementController`** styr byggplaceringen. Medan den är aktiv följer
  en kontur av fotavtrycket musen, med byggnadens mitt under pekaren: grön
  där byggnaden får stå, röd annars. Vänsterklick på giltig plats skickar
  `build` med de markerade byggarna och avslutar läget. Klick på ogiltig
  plats gör ingenting. Högerklick och Esc avbryter. Läget avbryts också om
  ingen markerad enhet längre kan bygga typen.
  - **En mur dras ut.** För en byggnadstyp med `wall: 'segment'` är
    placeringen en linje (`Placement.line`). Med mus: knappen ned sätter
    början (`lineFrom`), linjen följer pekaren, och knappen upp skickar
    `buildLine`. Före knapptrycket är linjen en enda del under pekaren.
    På pekskärm: första trycket sätter början, ett tryck utanför linjen
    sätter slutet (`lineTo`), och ett tryck på linjen bygger; innan
    början är satt visas bara texten "Tryck där muren ska börja".
    `planLine` räknas om varje bildruta. `PlacementView` ritar varje ruta
    grön eller röd, en genomskinlig bild av varje del i rätt variant, och
    under linjens slut antal delar och pris.
  - **Byggnadens bild** visas på fotavtrycket, 70 % täckande
    (`PLACEMENT_PREVIEW`): som den är där byggnaden får stå, och tonad
    röd där den inte får det. Byggnadstyper utan bild visar bara
    fotavtrycket.
  - **Förklaringen.** `placementProblem` säger varför en plats inte går:
    `blocked`, `unexplored`, `needsShore` eller `noWorkPlace`. Texten
    till varje orsak står i `STRINGS.hud.placement` och skrivs under
    fotavtryckets närmaste hörn. `Placement` bär `problem` och `note`.
  - **Två nivåer.** `footprintProblem` är reglerna för marken (upptagen,
    outforskad, intill vatten) och är billig; den räknas varje bildruta.
    `placementProblem` lägger till `noWorkPlace`: en byggnad som arbetas
    från stranden måste ge minst en arbetsplats, räknat från byggarens
    ruta om en sådan anges (`plannedWorkTiles`). Det kräver ett vägrutnät,
    så placeringen räknar det med arbetsplatserna nedan och inte varje
    bildruta. Ett klick och kommandot `build` använder alltid hela regeln.
  - **Arbetsplatser.** För en byggnad som arbetas från stranden
    (Fiskehyttan) räknas `plannedWorkTiles` ut för platsen, från den
    byggare som är markerad. Varje plats får en vit ring, och texten
    under fotavtrycket anger antalet ("3 fiskeplatser"). Blir det ingen
    plats alls visas byggnaden röd med "Ingen fiskeplats här". Uträkningen görs
    om när konturen flyttas, och annars högst varannan halvsekund.
  - Den måste skapas **efter** `SelectionController`. Phaser anropar
    lyssnare i den ordning de registrerades, och markeringslogiken ska hinna
    se att placering pågår och strunta i klicket, innan placeringen avslutas.
- **`SelectionView`** ritar dragrutan (grön kontur 1 px, 20 % fyllning, i
  världskoordinater) och orderringar (krymper och tonas bort på 400 ms av
  spelets tid).
- **`SelectionController`** hanterar mus och tangentbord:
  - vänsterklick markerar det som klickas, eller avmarkerar på tom mark
  - vänsterknapp + dra minst 4 px ger en dragruta som markerar egna enheter
  - Shift lägger till eller tar bort egna enheter
  - Esc avmarkerar
  - högerklick på en fientlig enhet eller byggnad ger anfallsorder, med röd
    ring
  - högerklick på ett eget ofärdigt bygge skickar markerade Samlare att
    hjälpa till
  - högerklick på en egen färdig byggnad som ger arbete (`isWorkplace`:
    en Odling eller en Fiskehytta) skickar markerade Samlare att arbeta
    där, med kommandot `work`
  - högerklick på ett träd eller bärsnår ger egna markerade Samlare en
    insamlingsorder; annars en flyttorder. Båda visar en ring. Träd är
    högre än en ruta, så `pickResourceTile` räknar på trädets ritade yta.
  - Markeringen ändras när knappen släpps.
  - `tapAt` är fingrets motsvarighet. Med egna enheter markerade ger ett
    tryck dem samma order som ett högerklick. Undantag: ett tryck på en
    egen enhet eller byggnad markerar den i stället, utom på ett ofärdigt
    bygge när någon som kan bygga det är markerad, och på en Odling när
    en Samlare är markerad. Utan egna enheter
    markerade fungerar trycket som ett vänsterklick.
  - Medan en byggnad placeras hör musen och Esc till placeringen.
  - Klick och dragruta räknar bara med det spelaren ser
    (`visibleEntities`). En markerad fiende avmarkeras när den försvinner
    in i dimman. En resurskälla på outforskad mark går inte att ge order om.
  - Reglerna ligger som rena funktioner i `selection.ts` och `picking.ts`.
    En markering är antingen ett antal egna enheter, eller en enda annan
    sak (byggnad, fiendeenhet eller kapitulerad enhet) som bara kan
    betraktas. Kapitulerade enheter kommer inte med i en dragruta.
  - Klickträffar räknas på simuleringens läge, inte det interpolerade.
    Enheter går före byggnader, även när de står dolda bakom en byggnad.
- **`TouchController`** tolkar ett finger på kartan (`touchGesture.ts`):
  - Fingret börjar som *väntande*. Rör det sig minst 10 px direkt blir det
    *panorering*: kartan följer fingret 1:1.
  - Har det legat still i 300 ms blir det *hållet*, och en grön ring med
    28 px radie visas under det. Dras det sedan blir det en *dragruta*,
    som markerar egna enheter när fingret lyfts.
  - Lyfts fingret utan att ha rört sig är det ett *tryck*, oavsett hur
    länge det låg kvar. Trycket går till byggplaceringen om en byggnad
    placeras, annars till `SelectionController.tapAt`.
  - Hålltiden räknas i spelets egen tid (samma klocka som `elapsedMs`), så
    att tester kan vänta på läget i stället för på väggklockan.
  - Ett finger som sätts ned på gränssnittet hanteras inte här. Medan en
    byggnad placeras blir fingret aldrig hållet, så dragrutan är avstängd.
  - Bara ett finger följs åt gången. Nyp-zoom finns inte.
- **Byggplacering på pekskärm:** ett finger kan inte sväva över kartan
  som en muspekare. Konturen börjar därför mitt i bilden och ligger kvar på
  sina rutor när kameran flyttas. Ett tryck utanför konturen flyttar den
  dit; ett tryck på konturen bygger, om platsen är giltig. "Avbryt"
  avslutar placeringen.
- **Byggnader i spelet (`render/buildings/`).** Byggnadstyper som finns i
  `BUILDING_ART` ritas från sina atlaser. I dag gäller det Storide
  (`bear_main`), Krigshall (`bear_barracks`), Visthus (`bear_storage`),
  Odling (`bear_field`), Fiskehytta (`bear_fishery`), Ide (`bear_den`),
  Vakttorn (`bear_tower`), Smedja (`bear_forge`), Kastbana (`bear_range`), Palissad (`bear_wall`), Port (`bear_gate`), Örtstuga (`bear_herbhut`) och Bytesbod (`bear_trade`), för båda sidorna. Alla byggnadstyper har därmed bilder; en typ utan
  bild ritas fortfarande som ett platshållarblock.
  - `BuildingLibrary` laddar atlaserna och gör en färgad kopia per
    spelare, på samma sätt som `CharacterLibrary`.
  - **Varianter.** En atlas kan ha flera utseenden av samma byggnad
    (`meta.variants`), med bilderna `<variant>_<stadium>` och
    `<variant>_shadow` (`frameOf`). Muren använder det: `EntityView`
    samlar varje bildruta var sidornas delar står (`wallOwners`), och
    `wallVariant` väljer utseende efter om sidans egna delar står intill
    längs x, längs y, båda eller ingen. En palissaddel i en rad är `x`
    eller `y`, annars `block`; en port är `x` eller `y`. Bilden byts när
    en granne byggs eller faller.
  - **Bild efter stadium** (`stageOf`): under halva bygget visas grund och
    stomme, från halva bygget väggarna med öppet tak, och när byggnaden är
    klar den färdiga. Byggnaden är alltid solid; den gamla genomskinlig-
    heten under bygget används inte för bilder.
  - Bilden står med fotavtryckets mitt på marken. Byggnadens skugga är en
    egen bild på markens djup; den är svagare (40 %) medan det byggs.
  - **Klick** träffar fotavtrycket och uppåt till ungefär takets mitt
    (`BUILDING_VISUALS.wallHeight`: 84 px för Storiden, 62 för
    Krigshallen, 48 för Visthuset). Träffytan räknas exakt
    (`buildingCovers`), inte genom att prova några höjder.
  - **Enheter bakom en byggnad.** De nya byggnaderna är tre till fyra
    gånger så höga som blocken var, och skulle dölja enheter två–tre rutor
    bakom sig. En figur som står där byggnaden täcker ritas därför ovanpå
    byggnaden med 50 % täckning (`UNIT_BEHIND_BUILDING_ALPHA`), så att
    spelaren ser den och kan följa den. Täckningen räknas som fotavtrycket
    förskjutet uppåt till 80 % av takhöjden; stommen i det första
    byggstadiet täcker ingenting. Byggnaden själv ändras inte.
  - **Byggnader man går på.** En byggnad med `walkable` (Odlingen) ritas
    som mark: på djupet `FLAT_BUILDING_DEPTH`, under markeringsringar,
    skuggor och allt som står på marken, och den räknas aldrig som något
    som skymmer enheter. Grödan ritas alltså inte framför en enhet som
    går genom den.
  - Livstapeln sitter 12 px över taket. Markering är fortfarande en grön
    kontur runt fotavtrycket.
- **Figurer (`render/characters/`).** Enhetstyper som finns i `CHARACTERS`
  ritas som figurer; övriga är platshållare. I dag gäller det alla tre
  enhetstyperna: Samlaren (`bear_worker`), Ramkrigaren (`bear_warrior`)
  och Ramkastaren (`bear_thrower`).
  - `GameScene.preload` laddar atlasens bas, mask och JSON-fil.
    `CharacterLibrary` gör sedan **en färgad kopia av atlasen per
    spelare**: pixlarna läses ut via en canvas, `recolorPixels` räknar om
    lagfärgsdelarna (samma formel som pipelinens `recolor`), och
    resultatet läggs in som en egen textur med atlasens bildrutor. Bas-
    och masktexturerna tas sedan bort.
  - Varje enhet är därefter **en enda bild** ur sin spelares textur. Det
    kostar inget per bildruta, hur många enheter det än finns, och
    fungerar likadant i WebGL och canvas.
  - `animation.ts` väljer vad som visas, som rena funktioner:
    `activityOf` (arbetar om enheten samlar vid en källa eller har kommit
    fram till ett bygge; går om den flyttade sig senaste steget; anfaller
    om den står still med ett mål och löpande nedkylning; annars står),
    `facingOf` (riktning ur en förflyttning i rutor), `frameAt`
    (bildruta ur tid), `attackFrame` (bildruta ur nedkylningen, så att
    hugget träffar i samma ögonblick som skadan delas ut) och
    `progressFrame` (bildruta ur hur långt ett arbetsmoment har kommit).
  - **Kast och stöt.** En enhet vars senaste anfall var ett kast
    (`task.threw`) har aktiviteten `throw`, annars `attack`. En figur
    utan animationen `attack` slår med `jab` om den har den (kastaren),
    annars med `chop` (arbetaren). `attackFrame` får tiden mellan två
    kast (`throwTicks`) eller två slag (`strikeTicks`), så att spjutet
    lämnar handen i samma steg som projektilen läggs i luften.
  - Arbete kontrolleras före rörelse i `activityOf`. En arbetare som
    knuffas åt sidan av en granne fortsätter alltså att hugga i stället
    för att växla till gång i ett par bildrutor.
  - **Arbetet avgör animationen.** `GATHER_ACTIVITY` säger hur varje
    resurs samlas: trä huggs (`chop`) och mat plockas (`pick`). Ett bygge
    hamras (`hammer`, `BUILD_ACTIVITY`). `SITE_ACTIVITY` säger hur en
    byggnad som ger en resurs arbetas, när det skiljer sig från resursen
    på kartan: en Odling hackas (`till`) och vid en Fiskehytta fiskas det
    (`fish`). En ny resurs eller ett nytt arbete läggs till i tabellerna,
    inte i ritkoden.
  - **Flera tag per enhet.** Långsamt arbete spelar loopen flera gånger
    för varje enhet av resursen: `workLoops` väljer det antal som håller
    tagen närmast animationens egen takt (Odlingen: 2,5 s per mat och en
    loop på 1 s ger 3 tag), och `progressFrame` tar antalet som tredje
    argument. Vid en byggnad vänder sig arbetaren mot `workFocus`: åkerns
    mitt, eller vattnet den fiskar i. Fiskeloopen är 1,6 s, lika lång som
    tiden per fisk, så spöet rycks upp en gång för varje fisk.
  - **Alla figurer har inte alla animationer.** `idle`, `walk` och
    `defeat` är obligatoriska; `attack`, `chop`, `pick`, `till`, `fish`
    och `hammer` är valfria. En figur utan `till` eller `fish` plockar i
    stället. `animationFor` väljer en ersättare när en saknas: en arbetare
    som beordras att slåss visar `chop` (den hugger med sin yxa), i takt
    med sin nedkylning precis som ett anfall. En figur som bara har `chop`
    använder den för allt arbete.
  - **Arbete i takt med insamlingen.** Samlaren gör ett hugg eller ett
    plock per enhet av resursen (1 per sekund): animationen stegas efter
    `workTicks`, och loopen börjar där yxan träffar eller handen plockar,
    vilket är i samma steg som enheten läggs i lasten. Vid ett bygge går
    hammarslagen på spelets klocka (ett slag per 0,6 s). Figuren vänder
    sig mot källans ruta respektive byggets mitt.
  - **Last som lager.** En figur som bär något ritas med en andra bild
    ovanpå sig: korgen fylld med ved eller bär. Atlasen har en sådan bild
    för varje bildruta av figuren (`<lager>.<bildruta>`), med de delar av
    figuren som skymmer lasten redan bortskurna, så bilden kan alltid
    ritas överst. `CHARACTERS[...].loads` säger vilket lager som hör till
    vilken last (`LoadKind`): ved, bär, fisk eller säd. Vilken last det
    är läses ur `unit.carryLoad`, inte ur resursslaget. Ett lager har
    bara bilder för de animationer där lasten kan förekomma (stå, gå och
    det egna arbetet); saknas bildrutan döljs lagret. Bilden skapas
    första gången enheten bär något. Den lilla fyrkanten finns bara kvar
    för platshållarformer.
  - `EntityView.updateCharacter` ritar figuren med fötterna på enhetens
    markpunkt. Den vänder sig åt det håll den går, eller mot sitt mål när
    den slåss, och behåller riktningen när den stannar. Tomgången går på
    spelets klocka. Gången stegas efter tillryggalagd sträcka, så att
    fötterna inte glider. Båda är förskjutna per enhet, så att inte alla
    rör sig i takt.
  - **Besegrad:** när en enhet kapitulerar spelas `defeat` en gång (0,7 s)
    på platsen där den föll. Därefter springer bilden i kapp enhetens
    verkliga läge på 0,6 s och fortsätter med gånganimationen och vit
    flagga. Det är bara bilden som dröjer; simuleringen flyttar enheten
    direkt, som förut.
  - Under varje figur ligger en mjuk skugga (en delad textur, på markens
    djup). Markering, livstapel och flagga ritas efter figurens höjd
    (`CHARACTER_VISUALS`), och ett klick träffar hela kroppen, inte bara
    en cirkel vid fötterna. Skuggan skalas per enhetstyp (`shadowScale`:
    0,84 för Samlaren).
  - En figur som bär något får samma lilla fyrkant som platshållarna, vid
    axeln: röd för mat, brun för trä. Korgen på ryggen ser likadan ut
    vare sig den är tom eller full.
  - Träffblink och utfall fungerar som för platshållarna.
- **Laddning.** `GameScene.preload` rapporterar hur stor del av filerna
  som är inlästa. `UiScene` ritar en laddningsstapel med procent
  (`STRINGS.loading`, mått i `loadingLayout`: 280 px bred, 14 px hög, mitt
  i bilden) över allt annat tills spelscenen är färdigbyggd. Under tiden
  syns inte startskärmen och inget svarar på tryck. Innan spelets kod
  alls har laddats visar sidan texten "Laddar …" i `index.html`; den tas
  bort när spelet startar. Den texten ligger i HTML-filen och inte i
  `strings.ts`, eftersom den måste finnas före koden.
- **Räknare och stresstart.** Med `?debug=1` skriver `UiScene` antal
  bilder per sekund (räknade under 500 ms, inte Phasers utjämnade värde),
  antal enheter och **tiden för ett simuleringssteg** under resursraden,
  t.ex. "58 bilder/s · 406 enheter · steg 2,1 ms (längst 9,4)".
  `GameScene.runSteps` mäter bara anropet till `tick`, inte vad bilden
  gör med resultatet (`recordStep` i `sim/clock.ts`; klockan läses i
  `render`, aldrig i `sim`). Det första talet är medelvärdet sedan
  förra utskriften, det andra det längsta steget under de senaste 10–20
  sekunderna (två fönster om 200 steg). `?stress=N` låter `createGame`
  ställa ut N extra enheter (`extraUnits`, `stressUnits`), hälften till
  varje sida, och `startStress` ger dem deras första order med vanliga
  kommandon.
- **`MapView`** ritar kartan från `state.map`, med bilder ur miljöns
  atlas (`SceneryLibrary`). Vilken bild en ruta får avgörs av rena
  funktioner i `scenery/scenery.ts`:
  - **Gräs:** en Blitter med en genererad romb på varje ruta, också under
    vattnet, på djup −1.
  - **Vatten och strand:** en Blitter på djup −0,95. Varje vattenruta får
    en av tre vattenbilder och därtill sina strandbitar (`waterFrames`):
    en bit längs varje sida som möter land, en som rundar hörnet mellan
    två sådana sidor, och en runt spetsen på en landruta som bara möter
    vattnet över hörnet. Strandbitarna sticker ut över landrutan intill
    och tonar ut mot gräset. Kartans utsida räknas som vatten.
  - **Träd, bärsnår och klippor:** en `Image` per ruta med djup =
    skärmhöjden för rutans mitt, så att föremål längre ned täcker dem
    bakom. Tre bilder av träd och tre av klippor; `variantOf(x, y, n)`
    väljer efter rutans koordinater, så samma ruta alltid får samma bild.
  - **Källor som minskar.** Ett bärsnår visar `bush_full` tills högst
    hälften är kvar (`BUSH_FEW_SHARE`), sedan `bush_few`. En tömd källa
    lämnar en liggande bild (`remainsFrame`): `stump` efter ett träd,
    `bush_bare` efter ett bärsnår. De ligger i en egen Blitter på djup
    −0,7, alltså under enheterna, som går över dem. Simuleringen vet
    inget om dem: rutan är gräs.
  - **Fiskeplatser:** `showFishingPlaces(tiles)` lägger bilden
    `fishing_place` (trampad sand och en hink) på varje ruta. Spelscenen
    räknar ut rutorna var 20:e bildruta med `workPlacesOf` för färdiga
    Fiskehyttor som spelaren ser.
  - `update(map, isExplored, view)` körs varje bildruta: den byter
    bärsnårets bild, byter en tömd källa mot det den lämnar, döljer
    föremål på outforskade rutor och döljer dem som ligger utanför
    kamerans bild (`OBJECT_REACH`: 48 px åt sidorna, 24 uppåt och 100
    nedåt, eftersom ett träd sticker upp ur sin ruta).
  - Klick: ett träd eller bärsnår träffas inom sin klickruta
    (`SCENERY_PICK` i `visuals.ts`), som följer bilden men slutar lite
    under trädets topp så att rutan bakom går att klicka på.
- **`CameraController`** flyttar huvudkameran:
  - piltangenter och WASD, 900 px/s
  - muspekaren inom 20 px från skärmkanten, 900 px/s. Aktiveras först när
    musen har rörts, så att det aldrig sker på pekskärm, och bara när
    pekaren är över spelytan.
  - dra med mittenknappen: kartan följer pekaren 1:1. Ett finger flyttar
    kameran genom `panBy`, som `TouchController` anropar
  - vänsterknappen flyttar inte kameran (reserverad för markering i fas 3)
  - **Begränsning:** bildens mittpunkt hålls inom kartromben
    (`clampWorldToMap`). Vid en kant glider kameran längs kanten.
- Phaser-inställningar: `Scale.RESIZE` (spelytan följer fönstret),
  `AUTO`-renderare, ljud avstängt.

## Figurpipeline (`tools/blender/`)

Figurerna byggs helt med kod i Blender, utan fönster och utan externa
tjänster. Spelet ritas med Phaser i 2D, så slutprodukten blir spritesheets
(PNG + JSON-atlas). Tre figurer finns: **björnkrigaren** (Ramkrigaren) och
**björnarbetaren** (Samlaren), som ritas i spelet, och **tigerkrigaren**,
den första figuren för nästa ras, som inte används i spelet än. Alla har
skelett och animationer och renderas i åtta riktningar. Björnarnas tre **byggnader** är
byggda i pipelinen och ritas i spelet. Se "Byggnader" nedan.

**Körning**

```
python3.13 -m venv tools/blender/.venv
tools/blender/.venv/bin/pip install -r tools/blender/requirements.txt
npm run build:characters      # alla figurer i figures.toml -> assets/characters/
tools/blender/.venv/bin/python tools/blender/build.py --race bear --unit warrior
tools/blender/.venv/bin/python tools/blender/build.py --race bear --unit warrior --sprites
tools/blender/.venv/bin/python tools/blender/build.py --race bear --unit warrior --animations
tools/blender/.venv/bin/python tools/blender/build.py --emblems
tools/blender/.venv/bin/python tools/blender/build.py --overview
tools/blender/.venv/bin/python tools/blender/build.py --race bear --building main
tools/blender/.venv/bin/python tools/blender/build.py --race bear --building main --sprites
tools/blender/.venv/bin/python tools/blender/build.py --scenery
tools/blender/.venv/bin/python tools/blender/build.py --scenery --sprites
tools/blender/.venv/bin/python tools/blender/build.py --race bear --unit warrior --check-mask
```

`npm run build:characters` kör `tools/blender/build.sh`, som skapar den
virtuella miljön och installerar `bpy` första gången och sedan bygger om
alla figurer från konfigfilerna. En figurs atlas tar cirka 1,5 minut.

- Blender körs som Python-modulen `bpy` 5.3.0 (kräver Python 3.13). Den
  virtuella miljön checkas inte in.
- Renderingen görs med **Cycles på processorn**. EEVEE går inte att använda
  utan grafikkort (`libEGL.so.1` saknas i molnmiljön).
- Ett bygge av en figurs förhandsbilder tar cirka två minuter.
- Efter en ändring i en konfigfil eller animation måste atlasen byggas om
  och checkas in; spelet läser bara de färdiga filerna.
- CI kör inte pipelinen. Genererade bilder checkas in.

**Filer**

| Fil | Ansvar |
|---|---|
| `build.py` | Bygger en figur (`--race`, `--unit`) och renderar förhandsbilderna till `assets/previews/<ras>_<enhet>/`. `--sprites` renderar figurens atlas till `assets/characters/`, och `--all` gör det för alla figurer i `figures.toml`. `--animations` ritar varje animation som en rad bildrutor. `--emblems` ritar alla sigill. `--overview` ritar alla figurer och byggnader i `figures.toml` till `assets/previews/overview.png`. `--building` (med `--race`) gör samma sak för en byggnad: förhandsbilder, eller atlas med `--sprites`. `--check-mask` jämför färgning via masken med direkt rendering. `--out` väljer annan mapp |
| `build.sh` | Det `npm run build:characters` kör: sätter upp Blender vid behov och bygger alla figurer |
| `figures.toml` | Listan över figurer och byggnader som spelet använder |
| `buildings.py` | Bygger och renderar byggnader: läser konfig, ställer upp scenen, kontrollerar storleksstandarden, renderar stadierna och skriver atlas och förhandsbilder |
| `buildings/<ras>/style.toml` | Rasens byggnadsstil: färgerna som alla dess byggnader delar. Med `shapes = "<annan ras>"` bygger rasen den andra rasens beskrivningar i sina egna färger (tigrarna, fas R1a), och `[game_buildings]` säger vilken byggnad i spelet var och en då är |
| `buildings/<ras>/<namn>.toml` | En byggnad: storleksklass, fotavtryck och listan av delar med mått och stadier |
| `lib/structures.py` | Byggnadsdelarna: stengrund, timmerväggar, stomme, sadeltak, takstolar, tornspira, dörr, sköld, baner, vimpel, palissad, tunna, låda, säck, vedtrave, brädhög, vapenställ, träningsdocka, byggnadsställning, skorsten, åkerjord, gröda, gärdsgård, fågelskrämma, utstakning, torkställning med fisk, nät, fönster, bikupa |
| `animations/` | Det gemensamma animationsbiblioteket: `base.py` (byggstenar), `idle.py`, `walk.py`, `attack.py`, `throw.py`, `jab.py`, `chop.py`, `pick.py`, `till.py`, `fish.py`, `hammer.py`, `defeat.py` |
| `lib/atlas.py` | Packar bildrutorna till en atlas och skriver JSON-filen |
| `lib/scale.py` | Storleksstandarden: räknar ut hur mycket en figur skalas, och kontrollerar bredden |
| `game.toml` | Gemensamt för alla figurer: rutstorlek, kameravinkel, skala, bildruta, kontur, skugga, kantmjukhet per delgrupp, ljus, lagfärger och sigillens färg |
| `races/<ras>.toml` | En ras: proportioner, drag (nos, kinder, ögonbryn, huggtänder, öron, puckel, svans), pälsfärger och vilket sigill den bär |
| `units/<enhet>.toml` | En enhetstyp: fart, animationer, rustningsdelar, vapen, övriga verktyg, sköld, lager, färger och pose. En ras som delar enheten med en annan har sina skillnader (spelets enhetstyp, fart) under `[race.<ras>]`, som läggs över resten när den rasen byggs |
| `emblems/<namn>.toml` | Ett sigill som platta former i lager |
| `lib/config.py` | Läser konfigfilerna |
| `scenery.py` | Miljön: bygger varje föremål, renderar det med byggnadernas kamera och ljus, ritar vatten och strand, packar atlasen och gör förhandsbilderna |
| `lib/nature.py` | Miljöns delar: gran, lövträd, stubbe, buske (med eller utan bär), klippblock, grotta, fiskeplats |
| `lib/ground.py` | Vattenrutan och strandbitarna, ritade med numpy direkt i rutans form |
| `scenery/scenery.toml` | Miljöns föremål, deras mått och färger, vattnets och strandens färger, och hur långt en skugga får nå |
| `lib/materials.py` | Material från hexfärger; lagfärgsmaterialet `team_color` |
| `lib/mesh.py` | `Builder` med grundformerna: `ellipsoid` (även kupol), `limb` (avsmalnande cylinder mellan två punkter), `box`, `sheet` (tyg). Sätter mjuka eller hårda kanter per delgrupp |
| `lib/skeleton.py` | Det gemensamma skelettet: benen (`BONES`), lösaren `solve` som placerar leder och ben för en pose, och `Rig` som bygger Blender-skelettet, binder delarna och bakar animationer |
| `lib/coat.py` | Pälsteckning och lång svans: ränder runt lemmar, bål och huvud, och en ringlad svans i segment. Slås på i rasens konfig under `[markings]` och `[tail]` |
| `lib/body.py` | Kroppen: bål, puckel, huvud, kinder, nos, käke, huggtänder, ögon, ögonbryn, öron, armar, ben, tassar, klor, svans |
| `lib/armor.py` | Rustnings- och klädesdelar. Krigarens: ringbrynja, bröstplåt med bukskenor, höftplåtar, axelskydd med taggar, pälskrage, armskenor, benskenor, bälte, vapenrock, hjälm med kam, mantel. Arbetarens: tunika, läderlindor, ett axelskydd av läder, förkläde, korg med remmar. Lätt rustning: korsade läderremmar med bröstbricka, midjeskärp och pannband i lagfärg |
| `lib/weapons.py` | Svärd, yxa, glav, kastspjut, hacka, metspö, hammare och rundsköld |
| `lib/emblem.py` | Läser ett sigill och lägger det på en yta (sköld eller mantel); ritar det även som platt bild |
| `lib/figure.py` | Sätter ihop kropp, rustning, vapen, sköld och sigill till en figur och binder den till sitt skelett |
| `lib/camera.py` | Ortografisk kamera, ljus och den osynliga mark som fångar skuggan |
| `lib/export.py` | Cycles-inställningar, de tre renderingspassen, färgning via mask och bildoperationer (kontur, skugga, halvering, spelets mark) |

**Hur en figur byggs**

1. `solve` räknar ut ledernas och benens lägen från rasens proportioner
   och enhetens stående pose.
2. Kroppen byggs led för led av enkla former. Figuren står på z = 0 och
   tittar mot −Y; dess vänstra sida är +X.
3. Rustningen läggs utanpå och får sina mått från rasens proportioner, så
   samma enhetskonfig passar en annan ras. Varje del slås av eller på i
   enhetens konfig.
4. Vapen sätts i en hand och skölden på en underarm.
5. Varje del är ett eget objekt med namn efter grupp: `body.*`, `armor.*`,
   `weapon.*`, `shield.*`. Byggaren håller reda på vilket ben varje del
   hör till (`Builder.attach`).
6. Kroppen skuggas mjukt (kanter under 75° jämnas ut) medan rustning,
   vapen och sköld har plana, hårda ytor. Vinklarna står i `game.toml`.
7. `Rig` skapar ett Blender-skelett i samma pose och fäster varje del stelt
   vid sitt ben. Delarna böjs alltså inte; lederna täcks av kulor i
   armbågar, knän och axlar.

**Storleksstandard.** Alla storlekar anges i **rutbredder**: bredden av en
markruta på skärmen (64 pixlar). En figurs höjd mäts på skärmen, från
marken till hjässan när figuren står rak. Hjälmkam, öron, vapen och sköld
kommer utöver det.

| Klass | Höjd i rutbredder | Pixlar | Jämfört med krigare |
|---|---|---|---|
| Arbetare (`worker`) | 0,46 | 29 | 0,84 |
| Krigare (`warrior`) | 0,55 | 35 | 1 |
| Ledare (`leader`, senare) | 0,66 | 42 | 1,2 |
| Åker och annan mark (`plot`) | ingen lägsta höjd | – | – |
| Liten byggnad, 2×2 rutor (`small`) | minst 1,0 | 64 | 1,8 |
| Stor byggnad, 3×3 rutor (`large`) | minst 1,4 | 90 | 2,5 |
| Torn på en ruta (`tower`) | minst 1,5 | 96 | 2,7 |
| Huvudbyggnad (`main`) | minst 1,8 | 115 | 3,3 |

- **Mot rutan:** en krigare är drygt en halv rutbredd hög, och högst 0,62
  rutbredder (40 pixlar) bred över axlarna med rustning. Två enheter som
  står en ruta isär är 32 pixlar isär i sidled på skärmen och 16 i höjdled,
  så deras kroppar överlappar med högst en femtedel. Det är ungefär
  förhållandet i klassiska strategispel med samma vy. Första försöket,
  0,62 rutbredder hög och 0,72 bred, gav en klump när en grupp stod
  tillsammans; det syntes först på skärmdumparna.
- **Mellan klasser:** en arbetare är en sjättedel lägre än en krigare. Även
  den minsta byggnaden är nästan dubbelt så hög som en krigare, och
  huvudbyggnaden drygt tre gånger så hög.
- **Mellan raser:** en ras får ändra höjden med högst ±15 % (`stature` i
  rasens konfig; björnen är 1,0 och måttstock).
- **Så följs den automatiskt:** ingen figur anger sin egen storlek. Rasens
  konfig beskriver proportioner, och enhetens konfig anger bara klass
  (`size_class`). `lib/scale.py` räknar ut en skalfaktor så att höjden
  blir klassens, och `build_figure` skalar hela figuren med den. Kamera och
  pixlar per Blender-enhet är desamma för allt som renderas. Är kroppen
  bredare än standarden tillåter stoppas bygget med ett felmeddelande.
- Atlasens JSON-fil anger klass, höjd och skalfaktor (`meta.figure`), och
  ett enhetstest (`atlas.test.ts`) kontrollerar att den incheckade atlasen
  följer standarden och stämmer med spelets mått (`CHARACTER_VISUALS`).
- Värdena står under `[scale]` i `tools/blender/game.toml`.
- **Byggnaderna i spelet är fortfarande platshållare och följer inte
  standarden än** (väggarna är 22–36 pixlar höga). Byggnadsmåtten gäller
  när byggnaderna byggs i pipelinen; `building_height_px` ger dem.

**Skelett.** Alla raser har samma 17 ben med samma namn och samma
föräldrar: `root` → `hips` → `chest` → `head`, `cape`, `upper_arm_l/r` →
`forearm_l/r` → `hand_l/r`, samt `hips` → `thigh_l/r` → `shin_l/r` →
`foot_l/r`. Bara längderna skiljer, och de kommer från rasens
proportioner. Vapnet följer `hand_r` och skölden `forearm_l`.

En **pose** säger åt vilket håll varje lem pekar, var fötterna står, hur
höfter, bröst och huvud är vridna, vart vapnet pekar, åt vilket håll
skölden vetter och hur långt manteln fladdrar ut. `solve` gör om det till
ett läge och en vridning per ben:

- Fötterna kan anges som mål på marken. Knät räknas då ut så att benet når
  dit (tvåledad benkinematik), vilket gör att samma gångcykel passar korta
  och långa ben.
- En lem behåller den vridning runt sin egen axel som den har i
  viloposen, så att knäskydd och axelplåtar sitter kvar på rätt sida.
- Poser anges i figurens eget rum, inte relativt en vilopose. Därför
  beror ingen animation på hur en viss figur råkar stå.

**Animationer.** Biblioteket i `animations/` är gemensamt för alla raser
och enheter. En animation är en funktion från fas (0–1) till pose. Den
utgår från enhetens egen stående pose och ändrar bara det som rör sig,
så samma gång fungerar för en krigare med svärd och sköld och för en
arbetare med fria händer. En enhets konfig listar vilka animationer den
använder (`[animations] list`).

| Animation | Bildrutor | Takt | Loop | Innehåll |
|---|---|---|---|---|
| `idle` | 6 | 4/s | Ja | Andning, vapnet vajar, huvudet vrids lite åt sidorna |
| `walk` | 8 | efter sträcka | Ja | Löpning: en fot i taget är i marken, däremellan är figuren i luften. Höfterna gungar, armarna pendlar mot benen, manteln fladdrar |
| `attack` | 10 | 10/s | Ja | Hugg ovanifrån. Loopen börjar när hugget träffar och slutar med uppladdningen inför nästa |
| `chop` | 8 | 8/s | Ja | Yxhugg: redskapet svingas ned från axeln, med eggen först. Loopen börjar när det träffar |
| `pick` | 8 | 8/s | Ja | Plock: figuren lutar sig fram och plockar med en hand i taget; den andra lyfter det plockade över axeln till korgen. Loopen börjar när höger hand plockar |
| `fish` | 8 | 5/s | Ja | Fiske: spöet hålls ut över vattnet och guppar lite medan figuren väntar; sedan rycks det upp. Loopen börjar när spöet rycks upp |
| `till` | 8 | 8/s | Ja | Hacka: redskapet lyfts över axeln, slås ned i jorden framför fötterna och dras mot kroppen. Loopen börjar när bladet biter |
| `hammer` | 6 | 10/s | Ja | Hammarslag i midjehöjd, från armbågen, medan andra handen håller emot. Loopen börjar när hammaren träffar |
| `defeat` | 7 | 10/s | Nej | Vacklar bakåt och går ned på knä med sänkt vapen och böjt huvud |

Loopar är sömlösa av konstruktion: periodiska rörelser använder hela
varv av sinus, och nyckelposer upprepar första posen vid fas 1. En loop
visar aldrig sin sista fas, som är lika med den första. Ingen dör i
spelet, så det som i uppdraget hette "dö" är `defeat`: figuren ger upp.

**Gång i takt med farten.** I `walk` står en fot stilla på marken medan
kroppen passerar över den: foten rör sig bakåt under kroppen i jämn takt.
Animationen anger hur långt kroppen färdas på ett varv (`distance`), och
atlasen anger sträckan i rutor. Spelet stegar bildrutorna efter **hur
långt enheten har rört sig**, inte efter tid (`travelFrame`). Fötterna
står därför stilla mot marken vid vilken fart som helst. Bygget
kontrollerar att ingen fot glider medan den är i marken (`check_feet`).

**Stegfrekvens.** Hur fort benen går följer av farten och steglängden.
Ett *varv* är ett steg med vardera foten. Regeln ligger i
`walk.ground_share` och `[gait] loops_per_second` i `game.toml`:

1. Gångens naturliga steglängd kommer ur benens längd: foten är i marken
   30 % av varvet och rör sig då 0,86 benlängder.
2. Enhetens fart står i enhetens konfig (`[movement] speed`, rutor per
   sekund). Farten delad med steglängden ger varv per sekund.
3. Hamnar det inom **1,8–3,0 varv per sekund** behålls den naturliga
   gången. Över 3,0 görs steglängden längre i stället: foten är i marken
   en kortare del av varvet och figuren svävar längre mellan stegen.
   Under 1,8 görs den kortare på samma sätt.
4. Bygget stannar om foten då skulle vara i marken mindre än 15 % eller
   mer än 55 % av varvet; då passar inte farten och benlängden ihop.

| Figur | Fart | Naturlig takt | Takt i spelet | Sträcka per varv |
|---|---|---|---|---|
| Björnkrigare | 2,2 rutor/s | 2,79 varv/s | 2,79 (oförändrad) | 0,79 rutor |
| Björnarbetare | 2,5 rutor/s | 3,79 varv/s | 3,00 (längre steg) | 0,83 rutor |

Farten finns alltså på två ställen: i `src/data/units.ts` och i
enhetens konfig. Ett enhetstest (`atlas.test.ts`) jämför dem, och
kontrollerar att takten i spelet ligger inom intervallet. Ändras en
enhets fart i spelet måste figuren byggas om, annars faller testet.

**Verktyg per animation.** En figur kan hålla olika saker i samma hand.
`[weapon]` hålls som standard; `hidden_in` listar animationer där den
inte syns. Varje `[[tool]]` är ett annat verktyg med `shown_in`: de
animationer där det hålls i stället. Björnarbetaren har yxan i handen
utom i `pick` (tomma händer), `till` (hacka), `fish` (metspö med lina
och flöte i lagfärg) och `hammer` (hammare). Alla verktyg byggs
på figuren och följer handen; bygget visar ett i taget.

**Vapen som lämnar handen.** `[weapon.hidden_frames]` listar, per
animation, de bildrutor där vapnet inte syns. Björnkastaren har
`throw = [0, 1, 2, 3, 4]`: från att spjutet har lämnat handen tills den
har tagit nästa ur kogret. `Studio.hold(animation, index)` läser det.

**Björnkastaren** (`units/thrower.toml`, spelets Ramkastare,
storleksklass `warrior`): tunika i lagfärg, korsade läderremmar,
lädermössa med band i lagfärg (`cap`), ett läderkoger snett över ryggen
med tre spjut i (`quiver`) och ett kastspjut i handen (`javelin`: skaft,
grepp, bindning i lagfärg och bladformad järnspets), som den håller
upprätt som en stav när den står. Två animationer är dess egna i
biblioteket: `throw` (12 bildrutor, loopen börjar när spjutet lämnar
handen) och `jab` (8 bildrutor, en stöt rakt fram som börjar när den
träffar).

**Lager.** Ett `[[layer]]` i enhetens konfig är en grupp delar som inte
hör till figurens egen bild, utan renderas som egna bilder som spelet
ritar ovanpå: `name` och `parts` (början på delarnas namn). För varje
bildruta renderas lagret ensamt, med resten av figuren urholkad
(`render_layer`), så att bilden bara innehåller det av lagret som syns.
Björnarbetaren har fyra: `load_wood` (vedträn i korgen), `load_berries`
(bär), `load_fish` (fiskar med stjärten upp) och `load_grain` (kärvar).
Lagrens bilder ligger i samma atlas, heter `<lager>.<bildruta>` och har
tom mask. `shown_in` på lagret säger vilka animationer det renderas för:
varje last finns för `idle`, `walk` och sitt eget arbete (ved för
`chop`, bär för `pick`, fisk för `fish`, säd för `till`). Atlasens
metadata har listan som `layerAnimations`. Utan den gränsen hade fyra
laster gjort atlasen dubbelt så stor.

Varje animation bakas till en Blender-action med en nyckelbild per ben
och bildruta (`Rig.bake`).

**Spritesheets.** `--sprites` renderar varje animation i åtta riktningar
(`s`, `se`, `e`, `ne`, `n`, `nw`, `w`, `sw`, namngivna efter vart figuren
tittar på skärmen; `s` är mot betraktaren) med samma kamera, ljus och
skala för alla figurer. Varje bildruta renderas i två pass (figur och
mask) och får sin kontur. Björnkrigaren blir 248 bildrutor.
Björnarbetaren blir 344, och med sina fyra lager 1176 bilder i atlasen
(1024×990 px).
Tigerkrigaren blir 248.

- **Trimning och packning.** Tom yta runt varje bild skärs bort och
  bilderna packas i rader (`lib/atlas.py`). Masken har exakt samma
  layout som basbilden, så en JSON-fil beskriver båda.
- **Format.** JSON-filen följer Phasers "JSON Hash". Bildrutorna heter
  `<animation>_<riktning>_<nummer>`. `anchor` anger fötternas punkt i den
  otrimmade rutan, så Phaser ställer figuren med fötterna på enhetens
  plats. `meta` har dessutom `scale`, `neutral` (den grå grundfärgen),
  `directions`, `animations` (bildrutor, takt, loop och för gången
  sträcka och varv per sekund), `figure` (storleksklass, höjd, skala och
  den fart gången är anpassad till) och `layers`.
- **Skugga.** Atlasen har ingen inbakad skugga. Med skugga blev varje
  bild nästan dubbelt så stor. Spelet ritar en mjuk skugga under varje
  figur i stället.
- **Storlek.** Atlasen renderas i `atlas_scale` gånger spelets pixlar.
  Med 1 är björnkrigarens atlas 1024×881 pixlar och 1,8 MB (bas och mask)
  och björnarbetarens 1024×707 pixlar och 1,6 MB. Med 2 blir de ungefär
  fyra gånger så stora. Förhandsbilderna renderas i
  `render_scale` (2).
- En bildruta där figuren når kanten stoppar bygget med ett felmeddelande
  (`sprite.frame` i `game.toml` är då för liten).

**Sigill.** Varje ras har ett sigill: ett djurhuvud i silhuett, i samma
anda som vapensköldar. Det beskrivs i `emblems/<namn>.toml` som former i
lager: `half` (högra halvan av en symmetrisk form), `pair` (en form som
speglas) eller `shape` (en hel form). Färgen `charge` är sigillets egen
färg; `field` släpper igenom lagfärgen och används för ögon, mun och
ränder. `build_emblem` delar formerna i små trianglar och lägger dem på en
yta via en funktion, så samma sigill passar en platt sköld och en böjd
mantel. Sigill finns för björn, tiger, apa och varg; bara björnens sitter
på en figur.

**Björnarbetaren** (`units/worker.toml`, storleksklass `worker`) bär en
tunika i lagfärg med kjol och korta ärmar, ett läderförkläde från bältet
och ned, läderlindor om underarmar och smalben, ett axelskydd av läder på
vänster axel och en flätad korg på ryggen med remmar över bröstet. I
höger hand har den en yxa, som vilar mot axeln när den står, och en
hammare när den bygger. Huvudet är bart. Den använder `idle`, `walk`,
`chop`, `pick`, `hammer` och `defeat`, och har inget sigill: det sitter
på sköld och mantel, som arbetaren saknar.

**Byggnader.** En byggnad har inget skelett och rör sig inte, så den går
inte genom figurkoden. Den sätts ihop av delar ur `lib/structures.py`
enligt sin konfig och renderas med samma kamera, ljus, kontur och
lagfärgsmask som figurerna (`buildings.py`).

- **Egen ram.** Konfigen anger allt i **rutor**: origo är fotavtryckets
  mitt på marken, x går längs spelets x-axel (nedåt höger på skärmen), y
  uppåt höger och z uppåt. Spelaren ser väggarna mot −y (till vänster) och
  +x (till höger). Byggnaden vrids ett åttondels varv och skalas till
  rutans storlek när den ställs i scenen.
- **Delar.** Varje `[[part]]` har en `type` och sina mått. Nya byggnader
  görs genom att kombinera delar i en ny konfigfil; en ny sorts del är en
  ny funktion i `lib/structures.py`.
- **Stadier.** Tre: `construction_1` (grund och stomme), `construction_2`
  (väggarna uppe, taket öppet) och `complete`. En del syns från sitt
  `from`-stadium till sitt `until`-stadium; utan dem hör den bara till den
  färdiga byggnaden. Spelet har i dag två lägen för en byggnad, under
  uppförande (med en byggandel 0–1) och färdig. En förstörd byggnad tas
  bort ur spelet, så något ruinstadium finns inte.
- **Storleksstandarden kontrolleras i bygget.** Taket måste nå minst den
  höjd storleksklassen kräver (vimplar och baner räknas inte), och ingen
  del får sticka ut mer än 0,12 rutor utanför fotavtrycket. Annars stannar
  bygget med ett felmeddelande.
- **Atlas.** `assets/buildings/<ras>_<namn>/` har samma tre filer som en
  figur. Bildrutorna är `construction_1`, `construction_2`, `complete`
  och `shadow` (den färdiga byggnadens skugga på marken, som egen bild).
  `anchor` är fotavtryckets mitt på marken. `meta.building` anger vilken
  byggnad i spelet den är till för, storleksklass, fotavtryck, takhöjd och
  lägsta tillåtna takhöjd.
- **Lagfärg:** nockens täckbräda, baner, vimplar och sköldarnas fält.

| Byggnad | I spelet | Fotavtryck | Klass | Krav | Takhöjd |
|---|---|---|---|---|---|
| `field` | Odling | 2×2 | `plot` | – | 31 px |
| `fishery` | Fiskehytta | 2×2 | `small` | 64 px | 69 px |
| `den` | Ide | 2×2 | `small` | 64 px | 75 px |
| `storage` | Visthus | 2×2 | `small` | 64 px | 79 px |
| `forge` | Smedja | 2×2 | `small` | 64 px | 74 px |
| `barracks` | Krigshall | 3×3 | `large` | 90 px | 112 px |
| `tower` | Vakttorn | 1×1 | `tower` | 96 px | 120 px |
| `main` | Storide | 3×3 | `main` | 115 px | 137 px |

Smedjan (`forge`, 2×2, storleksklass `small`) är en timmerverkstad under
skiffertak med en bred stenskorsten. Framför den står härden under ett
skärmtak, med glödande öppning mot gården, och i det fria ett städ på en
kubb med en hammare på, ett vapenställ och en tunna. Två nya delar i
`lib/structures.py`: `anvil` och `hearth`. Eldens och det blankslitna
järnets färger står i `forge.toml`.

**Utseenden av en byggnad (fas F1).** En byggnads konfig kan lista
`looks`, andra utseenden än det egna, som en uppgradering ger den:
`looks = ["stone"]` för mur, port och torn. En del med `look = "stone"`
är bara med i det utseendet, en med `look = "own"` bara i det egna, och
en utan är med i alla (tornets fot, plattform, stolpar, tak och vimpel).
`build_structure` ger för varje del vilka utseenden den hör till,
`StructureStudio.show(stage, variant, look)` väljer delarna, och
`export_building` renderar varje utseende i varje variant och stadium.
Bilderna heter `<utseende>_<variant>_<stadium>` (`stone_x_complete`),
eller `<utseende>_<stadium>` för en byggnad utan varianter
(`stone_complete`), och atlasens `meta.looks` räknar upp utseendena.
Deltypen `masonry` murar en låda i skift av två grå, vartannat lite
indraget, och sätter med `merlons` tinnar längs krönet: i en rad på en
smal mur, runt alla fyra kanter på en fyrkantig. Stenversionerna har
samma höjd som träversionerna (mur 45 px, port 48 px, torn 120 px), så
livstaplar och det som skymmer enheter ändras inte. I spelet väljer
`lookVariant(sheet.looks, variant, look)` bilduppsättningen, med
`fortification(...).look` för byggnadens sida; `EntityView.variantOf`
och `PlacementView` använder den, så en byggnad byter utseende genom att
byta bild i samma atlas.

**Varianter av en byggnad.** En byggnads konfig kan lista `variants`, och
en del kan ha `variant` (ett namn eller en lista): den är då bara med i
de utseendena. `build_structure` ger för varje del vilka varianter den
hör till, `StructureStudio.show(stage, variant)` väljer delarna, och
`export_building` renderar varje variant i varje stadium med sin egen
skugga. Förhandsbilden `stages.png` får en rad per variant.

Palissaden (`wall`, 1×1, ny storleksklass `wall`: minst 0,45 rutbredder,
29 px, ungefär som en soldat; palissaden är 45 px) har tre varianter:
`x` och `y` är en rad spetsade pålar tvärs över rutan med en list i
lagfärg på den sida spelaren ser, och `block` är en fyrkant av högre
pålar med ett plankgolv i, för hörn, korsningar och ensamma delar.
Byggstadierna är några få pålar (eller utstakning), varannan påle, och
alla. Delen `palisade` fick `gap` för glesare rader.

Porten (`gate`, 1×1, klass `wall`, 48 px och 60 med vimpel) har
varianterna `x` och `y`: två grova stolpar med en bjälke över, en list i
lagfärg, två portblad av plank med järnband (ny del `gate_leaves`) och en
liten vimpel. Byggstadierna är stolparna av färskt virke, och stolparna
med bjälken.

Kastbanan (`range`, 2×2, storleksklass `small`, taket 73 px) är ett högt
skärmtak av skiffer med list i lagfärg, som lutar sig mot en timmervägg
och bärs av tre stolpar framtill. Under taket står två spjutställ. På
gården står två halmtavlor på trefot, vända mot den sida där en planka
märker ut kastlinjen, och en tunna. Två nya delar i
`lib/structures.py`: `shed_roof` (pulpettak) och `target` (halmtavla med
ring i lagfärg, med eller utan ett spjut i). Halmens färger står i
`range.toml`. Byggstadierna är stomme med virke, och timmerväggen med
stolpar och bara takbjälkar.

Örtstugan (`herbhut`, 2×2, storleksklass `small`, taket 76 px; fas F2)
är en liten timmerstuga med sadeltak av skiffer med nock i lagfärg,
skorsten, två lysande fönster, dörr, sigill och vimpel. På gården ligger
två örtsängar (`soil` och `crops` med egna färger: grönt med lila
toppar), en bikupa och en tunna. Byggstadierna är stomme med vedtrave
och ställning, och väggar med bara takbjälkar.

Bytesboden (`trade`, 2×2, storleksklass `small`, taket 73 px; fas F2) är
en timmerbod i tomtens bakre halva under ett pulpettak av skiffer med
list och kappa i lagfärg, buret av stolpar framtill. Framför boden står
en disk av plankor med en säck och en låda på, och runt den en tunna,
lådor, säckar och en vedtrave. Inga nya delar i `lib/structures.py`
behövdes för någon av de två.

Vakttornet (`tower`, 1×1, storleksklass `tower`) är ett smalt timmertorn
på stenfot: ett skaft av stockar, en plattform som kragar ut över skaftet
med ett räcke av stockar, fyra stolpar som bär ett spetsigt skiffertak,
vimpel i lagfärg och rasens sigill på väggen mot betraktaren. Klassen
`tower` kräver 96 px: högre än ett litet hus, så att tornet syns fast det
bara står på en ruta. Byggstadierna är stomme med plank, skaft med
ställning och plattformens bara stolpar, och det färdiga tornet. Inga nya
delar behövdes i `lib/structures.py`.

Odlingen (`field`, 2×2, storleksklass `plot`) är en åker och inget hus.
Klassen `plot` har ingen lägsta höjd i `game.toml`; det som skiljer en
åker från en enhet är fotavtrycket. Den är en bädd av plöjd jord med
rader av säd på tre fjärdedelar, en gärdsgård längs de två bortre sidorna
och en fågelskrämma med rock i lagfärg. Fjärdedelen vid det bortre hörnet
är bar jord: där står arbetaren. Byggstadierna är utstakad mark med en
första fåra, sedan hela bädden med gärdsgård, sedan grödan.

Fiskehyttan (`fishery`, 2×2, storleksklass `small`) är en låg timmerhytta
längst bak på ett plankdäck, med nocken på tvären, så att den inte liknar
Visthuset. Framför den står en torkställning med fisk, vid sidan hänger
ett nät på tork, och på däcket står tunnor och en låda. Hyttan kan stå med
vilken sida som helst mot vattnet, så ingenting i bilden pekar mot det.

Idet (`den`, 2×2, storleksklass `small`) är en låg timmerstuga där det
mesta är tak: ett djupt halmtak som går nästan ned till marken, med
nocken i lagfärg. I gaveln sitter dörren och två fönster med ljus
inifrån, genom taket går en stenskorsten, och på gården framför ligger en
vedtrave och står en bikupa av halm. Halmtaket (egna färger i
`den.toml`) skiljer bostaden från hallarnas skiffertak.

Björnarnas stil (`buildings/bear/style.toml`): timmerhus på stengrund,
branta skiffergrå tak, järnbeslag och korsade vindskidor på gavlarna.
Storiden är en stor hall med ett torn mitt över taket, rasens sigill över
porten och baner på var sida. Krigshallen är en hall med ett lägre torn i
ena änden bakom en gård med palissad, träningsdocka och vapenställ.
Visthuset är ett litet hus med bred port och tunnor, lådor och säckar
längs sidan.

**Tigrarna** (`races/tiger.toml`) är den andra rasen i pipelinen. De är
byggda för att skilja sig från björnarna i siluett, inte bara i färg:

| | Björn | Tiger |
|---|---|---|
| Höjd mot standarden (`stature`) | 1,0 | 1,1 |
| Krigarens höjd på skärmen | 35 px | 39 px |
| Axelbredd (halv) | 0,66 | 0,44 |
| Benlängd (lår + smalben) | 0,66 | 0,96 |
| Bröstets bredd | 0,66 | 0,42 |
| Öron | runda | spetsiga |
| Svans | stubbe | lång och ringlad |
| Päls | enfärgad, puckel | randig |

**Aporna** (`races/ape.toml`, fas R4a) är den tredje rasen: `stature`
0,92, korta ben (lår + smalben 0,62), långa armar (överarm + underarm
1,08 mot björnens 0,94) med stora händer, framåtlutad bål, runda öron
vid huvudets sidor, brett ljust ansikte utan huggtänder, silvergrå päls
och en lång svans med mörka ringar (samma `[tail]` som tigerns).
**Stavbrodern** (`units/brother.toml`) har tunika, skärp och pannband i
lagfärg, läderlindor och en lång stav med mässingsbeslag (vapentypen
`staff` i `lib/weapons.py`), utan sköld. **Plockaren** är arbetarens
beskrivning på en apa. **Slungaren** är kastarens beskrivning med det
som skiljer under `[race.ape]`: en slunga i handen (vapentypen `sling`:
två remmar och en läderficka med en sten), som den behåller när stenen
flyger (`hidden_frames.throw = []`), och en stenpåse vid höften
(`pouch` i `lib/armor.py`) i stället för kogret. Apornas byggnader
byggs ur björnarnas beskrivningar i stilen `buildings/ape/style.toml`.
Stenen i luften är en egen del i landskapet (`sling_stone` i
`lib/nature.py`, bilden `stone`).

**Tigerkrigaren** (`units/raider.toml`, storleksklass `warrior`) har lätt
rustning: korsade läderremmar med en mässingsbricka, läderlindor, ett
axelskydd av läder, midjeskärp, höftskynke och pannband i lagfärg. Den
bär en glav (långt skaft med krökt klinga) och en liten rundsköld med
tigersigillet. Den använder samma skelett och samma animationer som
björnkrigaren (`idle`, `walk`, `attack`, `defeat`) utan ändringar i
dem. Farten är satt till 2,8 rutor per sekund, vilket ger 2,35 varv per
sekund med den naturliga gången; någon sådan enhet finns inte i spelet
än, så talet är det den är tänkt att få.

**Lagfärg och mask.** Hjälmkam, mantel, vapenrock, sköldens fält,
pannband, skärp, höftskynke, glavens tofs,
arbetarens tunika och sigillets `field`-delar använder materialet
`team_color`. De renderas inte
i någon lagfärg, utan i en neutral grå (`#bcbcbc`), och färgas efteråt.
Varje bild renderas i tre pass med samma ljus (`render_passes`):

1. **Figuren**, med lagfärgsdelarna grå.
2. **Masken**: bara lagfärgsdelarna, skuggade grå, med sin täckning som
   alfa. Övriga delar är urholkade (`is_holdout`), så att de skymmer men
   inte syns.
3. **Skuggan** på marken, från en osynlig yta som bara fångar skugga.

`recolor(bas, mask, färg)` byter sedan ut ljuset från de grå delarna mot
samma ljus skalat till lagfärgen:

```
ljus = linjär(bas) · alfa − linjär(mask) · maskalfa · (1 − linjär(färg) / linjär(grå))
```

Räkningen görs på ljusmängd (linjärt), inte på lagrade färgvärden. Spelet
ska göra samma räkning när bilderna laddas, en gång per lagfärg. Mot en
direkt rendering i lagfärgen skiljer resultatet i snitt 2–3 % per pixel
(`--check-mask`). Med vit grundfärg var felet dubbelt så stort, eftersom
vitt studsar mer ljus mellan ytorna än en riktig färg.

**Skala och upplösning.** En Blender-enhet är 24 spelpixlar för allt som
renderas. Figurens storlek kommer ur storleksstandarden: björnkrigaren
skalas med 0,79 och blir 35 pixlar hög till hjässan, cirka 41 med hjälm
och kam, och runt 50 med höjt svärd. En bildruta är 184×184
spelpixlar, så att ett svärd som svingas på rak arm ryms åt alla håll; den
tomma ytan trimmas bort i atlasen. Kameran ser ned i 30°, vilket
ger spelets rutform. Figuren vrids för olika vyer; kameran och ljuset står
still, så att ljuset alltid kommer från samma håll i bilden.

**Kontur och skugga.** Figuren får en mjuk mörk kant (0,75 spelpixlar).
I förhandsbilderna läggs den ovanpå sin renderade markskugga; bara
huvudljuset kastar skugga, och skuggan tonas ut mot bildrutans kant. I
spelets atlas ingår konturen men inte skuggan.

**Deterministiskt.** Ingen slump används när figuren byggs. Cycles kör med
fast frö, fast antal strålar och utan brusreducering. Två byggen efter
varandra ger identiska filer (kontrollerat med kontrollsummor). Det är
bara kontrollerat på samma maskin och samma Blender-version.

**Förhandsbilder**

- `assets/previews/overview.png`: **alla figurer och byggnader i verklig
  skala** på spelets rutnät: byggnaderna i en rad längst bak, figurerna i
  båda lagfärgerna framför. Övre bilden är fyra gånger spelets pixlar
  (`[overview] scale` i `game.toml`); den nedre är samma bild i spelets
  egna pixlar. Ordningen är den i `figures.toml`.
- `assets/previews/tiger_raider/`: samma bilder som för björnkrigaren.
- `assets/previews/bear_storage/`, `bear_barracks/`, `bear_main/`:
  `stages.png` (de tre stadierna på spelets mark, i dubbel storlek) och
  `teams.png` (den färdiga byggnaden i båda lagfärgerna, tre gånger
  spelets pixlar).
- `assets/previews/bear_worker/`: samma bilder för björnarbetaren, och
  `animations.png` med animationerna som bildrutor.
- `assets/previews/bear_warrior/`: `front.png`, `side.png`, `back.png`,
  `game_blue.png` och `game_red.png` (spelets kameravinkel),
  `mask_demo.png` (grå bas, mask och fyra färger ur samma rendering),
  `ingame_2x.png` (på spelets mark i dubbel upplösning, som på en
  telefon), `ingame_1x.png` (samma bild i spelpixlar),
  `sprite_base.png` och `sprite_mask.png` (en bildruta så som spelet
  kommer att få den) och `overview.png` (allt på ett ark).
- `assets/previews/emblems/`: ett sigill per ras och `all.png` med alla
  fyra i båda lagfärgerna.

### Miljön (`--scenery`)

`build.py --scenery --sprites` skriver `assets/scenery/scenery.json`,
`scenery.png` och `scenery_mask.png`: 37 bilder på 256×249 px (60 kB +
10 kB mask). Utan `--sprites` görs bara förhandsbilderna
`assets/previews/scenery/items.png` (alla föremål på en rad) och
`map.png` (ett stycke karta med sjö, skog, klippor och grotta).

- **Föremålen** (`[[item]]` i `scenery.toml`): `tree_1` och `tree_2`
  (granar av olika höjd), `tree_3` (lövträd), `stump`, `bush_full`,
  `bush_few`, `bush_bare`, `rock_1`–`rock_3`, `cave` och `fishing_place`.
  Därtill det som visar skada och lagning: `smoke_1`–`smoke_3` (rökpuffar),
  `fire_1`–`fire_4` (samma eld i fyra lägen) och `icon_repair` (en
  hammare, som blir muspekare). Rök och eld har varken skugga eller
  kontur (`shadow = false`, `outline = false` på föremålet); hammaren har
  kontur men ingen skugga. Skalstandarden ger dem egna spann: `effect`
  0,2–0,55 rutbredder (13–35 px) och `icon` 0,3–0,5 (högst 32 px, som en
  muspekare får vara). Tornets `arrow` (en pil som ligger platt och pekar
  åt höger; fjädrarna är i lagfärg; `projectile`, högst 0,2 rutbredder
  hög) och `hit` (en splitterstjärna; `spark`, 0,1–0,45).
  De byggs av delarna i `lib/nature.py` och renderas med samma kamera,
  ljus, kontur och skala som byggnaderna, så de hör hemma bredvid dem.
  Allt är låg-poly med platta ytor, som husen.
- **Storleksstandarden** (`[scale.scenery_height]` i `game.toml`, lägsta
  och högsta höjd på skärmen i rutbredder om 64 px) kontrolleras vid
  bygget och i `scenery.test.ts`: träd 0,9–1,5 (58–96 px), buskar
  0,2–0,45, klippor 0,25–0,75, grotta 0,45–0,8 och det som ligger kvar
  högst 0,3. Ett träd är alltså ungefär så högt som ett litet hus, och
  en buske lägre än en Samlare. Träden blir 59–75 px höga, buskarna
  22–24 px och stubben 6 px.
- **Fästpunkt.** Varje bild har rutans mitt som `anchor`, som
  byggnaderna, så spelet ritar den med fästpunkten på rutans mitt.
- **Skuggan beskärs** till en ellips vid foten (`[shadow_reach]`: 22 px
  åt sidan, 11 nedåt, 8 px mjuk kant). Den renderade skuggan av ett träd
  är lång, och genomskinliga pixlar kostar lika mycket att rita som
  täckande: beskärningen tog ett träds bild från cirka 6200 till 4100
  px² och atlasen från 512×162 till 256×217.
- **Vatten och strand** renderas inte i 3D utan ritas av `lib/ground.py`
  i rutans exakta form: tre vattenrutor med olika vågstreck, och
  strandbitar: vattnet ljusnar de sista 0,3 rutorna mot land, sedan en
  ljus bränning, 0,12 ruta sand och sand som tonar ut över ytterligare
  0,14 ruta av gräset intill (`[ground.shore]`; en ruta är cirka 29 px
  tvärs över på skärmen). Namnen är `shore_<sida>`,
  `shore_out_<hörn>` och `shore_in_<hörn>`, med sidorna `x+`, `x-`,
  `y+`, `y-`. Allt är deterministiskt: inga slumptal utan fast frö.
- **Masken** har bara grottans vimpel. Spelet färgar atlasen per spelare
  som övriga atlaser.

## Data (`src/data/`)

| Fil | Styr |
|---|---|
| `map.ts` | Kartans storlek, rutans storlek, standardfrö, startplatser, startresurser, startdammen (`startWater`), antal och storlek på skogar, bärsnår, klippor och sjöar |
| `maps.ts` | Banorna: för var och en antal och storlek på skogar, bärsnår, klippor och sjöar (allt annat är detsamma som i `map.ts`). Största frö som lottas |
| `camera.ts` | Panoreringsfart (tangenter, kant), kantmarginal, längsta bildrutetid |
| `sim.ts` | Simuleringssteg per sekund, flest steg per bildruta |
| `terrain.ts` | Terrängtyper, gångbarhet och vilken resurs de ger |
| `types.ts` | Vilka enhets- och byggnadstyper som finns |
| `units.ts` | Enheters kostnad, träningstid, HP, fart, bärförmåga, insamlingstakt, vad de kan bygga och om de kan laga |
| `buildings.ts` | Vilken flik i byggmenyn en byggnad ligger under (`menu`), vilka enheter den tränar, dess HP, storlek, kostnad, byggtid och om den är avlämningsplats; `repairPrice` för en byggnad utan pris; `attack` (skada, räckvidd, tid mellan skott, projektilens fart) för en som skjuter; `researches` för en som arbetar fram uppgraderingar. Start-HP för byggen och extra arbetares takt |
| `upgrades.ts` | Uppgraderingarna: för enheter vad varje ändrar, för vilka, och varje nivås pris, tid och tillägg; för byggnader vilka, utseendet, och varje nivås pris, tid, liv, rustning, skada och räckvidd |
| `repair.ts` | Lagning: andel av priset för en full lagning, liv per sekund, och hur mycket varje ytterligare arbetare ger |
| `resources.ts` | Mängd per källa, vilken last källan ger (`load`), sökradie när en källa tar slut |
| `setup.ts` | Björnarnas startbyggnad, startenheter och startresurser |
| `races.ts` | Raserna: vilka enheter och byggnader var och en har, och vad den börjar med |
| `ui.ts` | Dragtröskel, orderringens livslängd och storlek, blinktid vid nekad order, träffblink, utfall, skakning, varningstid, samt för pekskärm: hur långt ett finger får röra sig och ändå räknas som ett tryck (10 px), hålltid för dragruta (300 ms) och ringens radie. `damage`: under vilken andel liv en byggnad ryker och brinner, och rökens och eldens mått och takt. `projectile`: pilens båge, träffhöjd och träffeffektens tid och storlek. `rangeRing`: räckviddsringens färg |
| `ai.ts` | Datormotståndarens beslutstakt, antal arbetare, andel arbetare på trä, flest soldater, försvarsradie, anfallsvågor, lagning (`repair`), torn (`towers`) och forskning (`research`) |
| `production.ts` | Längsta produktionskö |
| `strings.ts` | All speltext (svenska) |

## Testgränssnitt

URL-parametrar:
- `?test=1` – exponerar `window.__TEST__`. Utan parametern finns det inte.
- `?seed=N` – frö för all slump, heltal 0–4294967295. Fungerar utan
  `?test=1`. Saknas det eller är ogiltigt lottas ett frö mellan 1 och
  99 999; i testläge används i stället `MAP_GEN_CONFIG.defaultSeed` (1),
  så att ett test ser samma match varje gång.
- `?map=granheden`, `vindstappen`, `barnstensdjungeln` eller `dimsjoarna`
  – banan, och den bana startskärmen visar som vald. Fungerar utan
  `?test=1`. Ett okänt namn ger den bana som är sparad i fliken, annars
  Granheden.
- `?race=bear`, `tiger` eller `ape`, och `?enemy=` på samma sätt – spelarens
  klan och motståndarens, och de klaner startskärmen visar som valda.
  Fungerar utan `?test=1`. Ett okänt namn ger det som är sparat i
  fliken, annars björnarna.
- `?fog=0` – stänger av krigsdimman. Fungerar bara tillsammans med
  `?test=1`.
- `?ai=0` – ingen datormotståndare; den andra sidan står still. Fungerar
  bara tillsammans med `?test=1`.
- `?level=easy`, `medium` eller `hard` – datorspelarens svårighetsgrad,
  och den nivå startskärmen visar som vald. Fungerar bara tillsammans med
  `?test=1`; ett okänt namn ger den nivå som är sparad i fliken, annars
  Medel.
- `?start=0` – ingen startskärm; matchen börjar direkt. Fungerar bara
  tillsammans med `?test=1`. `openGame` i `tests/e2e/helpers.ts` lägger
  till den om testet inte ber om startskärmen
  (`openGame(page, '', { startScreen: true })`).
- `?debug=1` – visar en räknare under resursraden: bilder per sekund,
  antal enheter och tiden för ett simuleringssteg i millisekunder
  (medel, och det längsta på senare tid), uppdaterad två gånger per
  sekund. Fungerar utan `?test=1`, så att den kan användas på den
  publicerade sidan.
- `?stress=N` – matchen börjar med N extra enheter (högst 500), **hälften
  till varje sida**, på de lediga rutorna närmast varje Storide, och
  **utan datorspelare**. `?stress=400` ger alltså 200 per sida, som i en
  fullsatt match mellan två spelare (406 med de sex Samlarna från
  början). Slår även på räknaren. Fungerar utan `?test=1`.
  Befolkningstaket gäller inte de extra enheterna. (Till och med
  2026-11-16 fick spelaren alla N, och datorspelaren spelade.)
- `?side=1` – spelaren har sida 1 och datorn sida 0. Fungerar bara
  tillsammans med `?test=1`.
- `?lockstep=N` – spelarens order utförs N turer (N × 4 steg) efter att
  de gavs, som i en match mellan två spelare; högst 20. Fungerar bara
  tillsammans med `?test=1`.
- `?stressmode=still`, `gather` eller `fight` – vad stresskörningens
  enheter gör. `gather` gäller när inget annat sägs.
  - `still`: Samlare som står där de ställdes.
  - `gather`: Samlare som samlar, vartannat lag trä och resten mat, så
    många vid varje källa som får plats där, de närmaste källorna på
    den egna kartsidan först. Med 400 får omkring 240 en plats; resten
    står kvar.
  - `fight`: soldater, var tredje en Ramkastare, som får en enda
    förflyttningsorder per sida till kartans mitt och slåss där.

I testläge finns dessutom `window.__TEST_LOADING__()` från första stund,
innan spelet är byggt: vad laddningsstapeln visar (`visible`, `percent`,
`text`).

`window.__TEST__`:
| Fält | Innehåll |
|---|---|
| `ready` | `true` när scenen är skapad och första bildrutan har körts |
| `camera.x`, `camera.y` | Världskoordinat för bildens övre vänstra hörn |
| `camera.width`, `camera.height` | Bildens storlek i pixlar |
| `camera.centerTile` | Rutkoordinat (decimal) för punkten mitt i bilden |
| `elapsedMs` | Summan av all bildrutetid spelet har bearbetat (varje bildruta högst 100 ms). Går långsammare än väggklockan på en långsam maskin |
| `getState()` | En kopia av hela `GameState`, även det spelaren inte ser. Vad spelaren ser står i `players[0].visibility` |
| `getChecksum()` | Kontrollsumman av hela spelläget, räknad av webbläsaren själv (`checksum`). Två webbläsare som har spelat samma match ger samma tal |
| `issue(command)` | Ger en order som spelarens inmatning gör: genom turerna. Med `?lockstep=N` utförs den N turer senare, och svaret är vad den skulle svara nu |
| `advance(n)` | Kör `n` simuleringssteg direkt |
| `spawnUnit(type, owner, x, y)` | Skapar en enhet på en ruta och ger dess id. Genväg för tester; spelet gör aldrig så |
| `getAlert()` | Varningstexten överst; tom när ingen visas |
| `getOutcome()` | Slutskärmen: `visible`, `title`, `detail` (banan och kartans nummer), `button` och `sameMap` (`label`, mittpunkt `x`/`y`) |
| `getStartScreen()` | Startskärmen: `visible`, `title`, `help`, `button` (`label`, mittpunkt `x`/`y`), `levelTitle`, `levels` (`id`, `label`, `chosen`, mittpunkt `x`/`y`), `map` (`id`, `title`, `label`, mittpunkt `x`/`y`, `width`) och `clans` (`own` och `enemy`, var och en med `id`, `title`, `label`, mittpunkt `x`/`y`, `width`) |
| `getMatch()` | Matchens bana och frö: `map`, `seed`. Sidornas raser står i `getState().players[i].race` |
| `getHudButtons()` | Knapparna under resursraden: `id` (`base` eller `deselect`), `label`, mittpunkt `x`/`y`, `width`, `height`. Tom medan startskärmen visas |
| `getTouchMode()` | Vad fingret på kartan gör: `pending`, `held`, `pan`, `box`, eller `none` utan finger |
| `getShakeCount()` | Antal skärmskakningar hittills |
| `getFrameCount()` | Antal ritade bildrutor hittills. Med en klocka ger det bildfrekvensen |
| `getUnitSprite(id)` | Hur en enhet som ritas som figur ser ut just nu: `animation`, `direction`, `frame` (bildrutans namn), `texture`, `load` (bildrutan för lasten som ritas ovanpå, eller `null`) och `behindBuilding` (om den står bakom en byggnad och ritas svagt ovanpå den). `null` för platshållare |
| `getDebug()` | Vad räknaren från `?debug=1` visar: `visible`, `text` (bilder per sekund, antal enheter och stegtid) och `fps` |
| `getNotice()` | Meddelandet som förklarar en nekad order, eller en tom sträng |
| `getBuildingSprite(id)` | Hur en byggnad som ritas från bilder ser ut just nu: `frame` (`construction_1`, `construction_2` eller `complete`) och `texture`. `null` för platshållarblock |
| `getBuildingProgress(id)` | Hur långt stapeln över en byggnad har kommit, 0–1: uppgraderingen den arbetar fram. `null` när ingen stapel ritas |
| `getHudStats()` | Markeringspanelens tredje rad: vad den markerade enheten kan, med uppgraderingar. Tom när inget visas |
| `getProjectiles()` | Det som är i luften så som det ritas: `projectiles` (varje pil och spjut spelaren ser, med `id`, plats i världspixlar, `rotation` i radianer, `texture` och bildens namn `frame`), `bursts` (antal splitterstjärnor som visas nu) och `burstsShown` (antal som har visats sedan start) |
| `getRangeRings()` | Id på de byggnader som har en räckviddsring ritad runt sig: markerade färdiga byggnader som skjuter (gul ring) eller läker (grön ring) |
| `getHealed()` | Id på de synliga enheter som har läkningens gröna kors ritat över sig just nu |
| `getBuildingDamage(id)` | Skadan som ritas på en byggnad: `level` (`none`, `smoke` eller `fire`) och antalet rökpuffar (`puffs`) och eldar (`flames`) |
| `getPointer()` | Muspekaren: `shown` (`repair` medan den är hammaren över en skadad byggnad som de markerade skulle laga, annars `default`), `css` (spelytans CSS-markör) och `repairTarget` (byggnadens id eller `null`) |
| `setLife(id, life)` | Sätter livet på en enhet eller byggnad till ett tal över 0, som efter en träff eller en lagning. För tester som behöver en skadad byggnad utan att spela en strid först |
| `getScenery(tileX, tileY)` | Vad miljön ritar på en ruta: `object` (bilden av det som står där och syns, t.ex. `tree_2` eller `bush_few`, annars `null`), `lying` (bilderna som ligger på marken: `stump`, `bush_bare`, `fishing_place`) och `water` (vattenrutans bilder i ritordning: vattnet och dess strandbitar) |
| `getObjectCount()` | Antal stående föremål i miljön som ritas just nu, efter att de utanför bilden har dolts |
| `command(cmd)` | Utför ett kommando i simuleringen direkt, för vilken sida som helst, och ger tillbaka dess `CommandResult`. En genväg för tester; spelarens egna order går genom `issue` |
| `getSelection()` | Id för markerade entiteter |
| `getHud()` | Vad markeringspanelen visar: `visible`, `title`, `detail` |
| `getResourceBar()` | Texterna i resursraden: `food`, `wood`, `population` |
| `getFlashing()` | Vilka av resursradens texter som blinkar rött just nu |
| `getCommandPanel()` | Kommandopanelen: `visible`, `buttons` (`label`, `cost`, `info`, mittpunkt `x`/`y`, knappens bredd `width`, bredden på den bredaste av de tre raderna som den ritas `textWidth`, och `disabled` för en knapp som inget kan göra just nu), `tabs` (byggmenyns flikar: `label`, `active`, mittpunkt `x`/`y`; tom för paneler utan flikar), `queue` (`label`, mittpunkt `x`/`y`), `progress` |
| `getPlacement()` | Byggnaden som placeras: `building`, `x`, `y`, `valid`, och när de finns `problem` (varför platsen inte går), `note` (texten under fotavtrycket), `places` (arbetsplatserna runt byggnaden), `variant` (portens utseende) och `line` (för en mur: varje ruta i linjen med `state` `place`, `blocked` eller `standing` och delens `variant`; `x` och `y` är då linjens slut); `null` när ingen placering pågår |
| `getPlacementPreview()` | Bilden av byggnaden som placeras: `texture`, `red` (sant när den visas röd), `frame` (bildens namn i atlasen) och `pieces` (för en mur: hur många delar som visas); `null` utan placering eller utan bild |
| `getOrderMarkerCount()` | Antal synliga orderringar |
| `tileToScreen(x, y)` | Skärmposition för en punkt i rutkoordinater. Heltal är ruthörn; lägg till 0,5 för rutans mitt. Enheters `x`/`y` kan skickas som de är |
| `centerCameraOnTile(x, y)` | Centrerar kameran på en punkt i rutkoordinater |

Simuleringen går i realtid även i testläge; `advance(n)` läggs ovanpå. Läs
därför `tick` före och efter `advance` i samma `page.evaluate` om det exakta
antalet spelar roll.

Spelet startar med kameran vid spelarens bas, nära kartans hörn. Tester som
behöver utrymme att panorera anropar först `centerCameraOnMapMiddle`.

Enheter rör sig i realtid även i testläge. Ett test som ska klicka på en
enhet måste läsa dess läge precis innan, eller klicka innan enheten får en
order.

Datormotståndaren är på som standard. Den tränar, bygger och flyttar sina
enheter, och skickar sin första våg efter 4 minuter speltid. Tester av
annat än AI:n som behöver en stillastående motståndare, eller som stegar
fram längre än så, ska öppna spelet med `&ai=0`. I enhetstester:
`createGame(seed, undefined, undefined, { ai: [] })`.

Sysslolösa Ramkrigare anfaller fiendeenheter inom 6 rutor på eget
initiativ. Ett test som vill ha stillastående soldater måste ställa dem
längre bort än så från motståndarens enheter (`quietTiles` i fas
7-testerna).

Gränssnittet ritas om en bildruta efter att tillståndet har ändrats. Tester
som läser `getHud`, `getResourceBar` eller `getCommandPanel` efter en
ändring ska använda `expect.poll`.

En skärmdump tar runt 400 ms att ta. Effekter som är kortare än så (300 ms
blinkning, 400 ms orderring) går inte att fånga på bild; de kontrolleras via
testgränssnittet.

Rutor inom 4 rutor från en startposition är alltid fria från terränghinder.
Tester som behöver en garanterat fri ruta ska välja en sådan och inte anta
något om rutor längre bort (`openTileNearBase` i fas 3-testerna). En 2×2-plats
ryms inom det området bredvid Storiden (`freeVisthusOrigin`), men ingen
3×3-plats gör det. Tester som behöver en större plats letar upp en i det
aktuella tillståndet (`freeOriginNear` i fas 6-testerna).

Pekstyrning testas med ett emulerat finger (`finger(page)` i
`tests/e2e/helpers.ts`, som skickar pekhändelser via Chromes
utvecklarprotokoll; testet behöver `test.use({ hasTouch: true })`). Ett
finger som ska flytta kameran måste röra sig innan 300 ms speltid har
gått. Skicka därför nedsättningen och första rörelsen tillsammans
(`Promise.all([touch.down(…), touch.move(…)])`). Ett test som ska rita en
dragruta väntar med `expect.poll` på att `getTouchMode()` ger `held`.

Webbläsartester som mäter fart jämför mot `elapsedMs`, inte mot verklig tid
(`measurePanSpeed` i `tests/e2e/helpers.ts`). Då beror resultatet inte på
maskinens bildfrekvens.

`E2E_CPU_THROTTLE=8 npm run e2e` bromsar webbläsaren åtta gånger, för att
återskapa de låga bildfrekvenserna på CI-maskiner.

Enhetstester ligger bredvid koden som `*.test.ts` under `src/` och körs med
Vitest i Node. Playwright kör mot produktionsbygget via `vite preview`.

## Viktiga beslut

| Fas | Beslut | Skäl |
|---|---|---|
| 1 | Använd verklig tid mellan bildrutor, inte Phasers `delta` | Phaser begränsar `delta` till 1/60 s under de första 120 bildrutorna och när sidan saknar fokus. Vid låg bildfrekvens gick kameran då för långsamt (300 i stället för 900 px/s vid 20 bilder/s). Simuleringens tidssteg använder samma mätning. |
| 1 | Webbläsartester mäter fart mot spelets egen tid (`elapsedMs`) | Varje bildruta begränsas till 100 ms. På GitHub-maskinerna tar en bildruta 100–250 ms, så mätt mot väggklockan gick kameran långsammare än 900 px/s och testerna fallerade ibland. |
| 1 | Kameran begränsas via bildens mittpunkt, inte via kartans omslutande rektangel | Kartan är en romb. Med en rektangel som gräns visade hörnen nästan bara tomrum. |
| 1 | TypeScript 6.0 i stället för 7 | typescript-eslint kräver TypeScript < 6.1. |
| 1 | `@playwright/test` låst till 1.63.0 | Samma version som den förinstallerade webbläsaren i Claudes molnmiljö. CI installerade först matchande webbläsare själv; sedan 2026-11-18 kör jobbet i Playwrights avbild av samma version. |
| P | CI kör i Playwrights avbild i stället för att installera webbläsarna | Installationen hämtade omkring 190 systempaket från Ubuntus paketspegel. När spegeln var långsam tog det steget över 26 minuter, och jobbet bröts vid 30 två gånger i rad. Avbilden har webbläsarna och paketen från början. Versionen i `ci.yml` måste följa `package.json` |
| 1 | Speldata som typade TS-objekt (`as const`), inte JSON | Typkontroll av datat utan extra verktyg. |
| 1 | Namngivna importer från Phaser (`import { Scene } from 'phaser'`) | Fungerar med Phasers ESM-bygge i Vite. |
| 2 | Slumpgeneratorns tillstånd ligger i `GameState`, inte i en klass | Tillståndet ska gå att kopiera och jämföra som ren data, och två spel med samma frö ska förbli identiska. |
| 2 | Terräng lagras som textsträngar (`'grass'`, `'tree'` …) | Läsbart i tester och i `getState()`. 4096 rutor är för få för att packning ska löna sig. |
| 2 | Träd, bärsnår och klippor är enskilda bilder, inte en Blitter | De måste kunna djupsorteras mot enheter som går mellan dem, och tas bort en och en när resurser tar slut. |
| 2 | Nytt försök i stället för att gräva en väg när kartan blir avskuren | En grävd korridor syns som en rak linje. Efter 20 försök används en karta med bara startresurser, som alltid är sammanhängande. |
| 2 | `isReachable` räknar bara kantgrannar | Det är ett strängare krav än enheternas rörelse i åtta riktningar, så en godkänd karta är alltid framkomlig. |
| 3 | Markeringen ligger i `render/`, inte i `GameState` | Den är gränssnittstillstånd för en spelare och påverkar inte simuleringen. AI:n har ingen markering. |
| 3 | Kommandon utförs direkt, inte i en kö till nästa steg | Enklast, och fortfarande deterministiskt eftersom inget kan hända mitt i ett steg. Behövs inspelning eller nätverk senare får en kö läggas till. |
| 3 | `prevX`/`prevY` ligger i simuleringens tillstånd | Renderingen behöver läget före senaste steget för att interpolera. Att låta simuleringen spara det är enklare och säkrare än att renderingen gissar när ett steg har körts. |
| 3 | Vägsökningens kostnader är heltal (10 och 14) | Jämförelser mellan vägar blir exakta, utan avrundningsfel. |
| 3 | Startenheterna står framför Storiden och speglas inte mellan sidorna | Enheter bakom en byggnad döljs av den; i första versionen syntes spelarens Samlare inte alls vid start. Skillnaden mellan sidorna är högst ett par rutor. |
| 3 | Gränssnittet är en egen scen (`UiScene`) | Egen kamera gör att det står still när kartan rullar, och det följer den planerade strukturen i `tech-stack.md`. |
| 4 | Resursmängder ligger i `map.resourceAmount`, parallellt med `terrain` | Källor är rutor, inte entiteter. En lista per ruta är enklast att slå upp i och följer med när tillståndet kopieras. |
| 4 | Insamlingen räknar hela steg (`workTicks`), inte bråkdelar | 1 enhet per sekund blir exakt 20 steg, utan avrundningsfel som kan ge en enhet för mycket eller för lite. |
| 4 | En enhet kan byta fas flera gånger i samma steg | Annars går ett steg förlorat vid varje fasbyte, och tiderna i GDD:t stämmer inte exakt. |
| 4 | Närmaste avlämningsplats räknas fågelvägen, inte efter vägens längd | Billigt och nästan alltid samma svar. Kan bytas om kartor med långa omvägar visar sig ge fel val. |
| 5 | Kommandon ger tillbaka ett resultat (`CommandResult`) | Gränssnittet behöver veta varför en order nekades för att kunna blinka rätt siffra, och AI:n behöver veta om ordern gick igenom. |
| 5 | Enheter i kö räknas mot befolkningstaket | Annars kan flera byggnader köa förbi taket, och färdiga enheter måste då vänta eller taket brytas. |
| 5 | Kommandopanelen har inga interaktiva Phaser-objekt | Placering och klickträffar blir rena funktioner som kan enhetstestas, och testerna kan fråga var knapparna ligger. |
| 5 | Textfärg ändras bara när blinkningen börjar eller slutar | `Text.setColor` ritar om hela texten. Första versionen satte färgen varje bildruta. |
| 6 | Typnamnen `UnitType` och `BuildingType` skrivs ut i `types.ts` | Enheter pekar på byggnader (vad de bygger) och byggnader på enheter (vad de tränar). Att härleda namnen ur tabellerna gav en cirkel som TypeScript inte kunde lösa. |
| 6 | Ett bygge blockerar sina rutor från att det placeras | Annars kan enheter stå inuti byggnaden när den blir klar. Enheter på väg igenom får ny väg direkt. |
| 6 | Byggarbete räknas i arbetarsteg, inte i tid | Takten 1, 1,5, 2 … per steg är exakt i flyttal, så byggtiderna blir exakta. |
| 6 | Byggplaceringen är en egen styrklass som tar över musen | Markering och placering tolkar samma klick olika. Ett tydligt läge är enklare att resonera om än villkor utspridda i markeringslogiken. |
| 7 | Simuleringen rapporterar händelser i `state.events`, och spelscenen kör ett steg i taget | Blink, utfall, skakning och varning hör till enstaka ögonblick som inte går att läsa ur tillståndet efteråt. Listan byts varje steg, så den växer inte i långa körningar utan rendering. |
| 7 | Grottor är terräng plus en post i `map.caves`, inte entiteter | De kan inte anfallas, markeras eller flyttas. Som terräng blockerar de vägar och byggplatser utan särskild kod. |
| 7 | Platsen i grottan reserveras när enheten kapitulerar | Annars kan flera enheter på väg mot samma grotta överfylla den. |
| 7 | Soldater anfaller självmant bara enheter, inte byggnader | Annars vandrar sysslolösa soldater iväg mot närmaste fiendebyggnad. Byggnader anfalls på order. |
| 7 | `approachPath` är en ny, delad funktion; insamlingens egen motsvarighet är orörd | Samma idé (sprid enheter runt ett mål) behövdes för strid och grottor. Att lägga om insamlingen till den vore en refaktorering utanför fasen. |
| 8 | Synligheten ligger i `GameState` och räknas om varje steg | Den styr spelregler (anfall, byggplacering), inte bara ritningen, och AI:n kommer att behöva samma frågor. Omräkningen är billig på en 64×64-karta. |
| 8 | Dimman har en av/på-flagga i tillståndet | Enhetstester av andra saker och `?fog=0` behöver ett läge där alla ser allt, utan särfall utspridda i koden. |
| 8 | Dimman ritas som en romb per ruta i en Blitter | Ett ritanrop för hela dimman, och bara ändrade rutor uppdateras. |
| 9 | AI:n är en funktion som körs från `tick`, med sitt minne i `GameState` | Den blir deterministisk och följer med när tillståndet kopieras, och hela matcher kan köras i enhetstester utan webbläsare. |
| 9 | AI:n slipper krigsdimman genom ett villkor i synlighetsfrågorna | GDD:t säger att den inte påverkas av dimman. Ett ställe i koden räcker, och anfall och byggplacering fungerar utan särfall. |
| 9 | Vågorna har ett tidsfönster, inte bara en tidpunkt | Med bara en tidigaste tid kan en våg vänta för alltid på soldater som aldrig kommer. Efter fönstrets slut går den med vad som finns. |
| 10 | Fingrets hålltid räknas i spelets tid och läget syns i testgränssnittet | Tester kan vänta på att fingret blivit "hållet" i stället för att sova en viss tid, och en långsam maskin kan inte göra om en dragning till en dragruta mitt i ett test. |
| 10 | Gränssnittet stoppar tryck det agerar på (`stopPropagation`) | Ett tryck på "Avmarkera" tog bort knappen innan spelscenen frågade om trycket låg på gränssnittet. Fingret började då flytta kameran. Samma fel fanns för "Starta". |
| 10 | Byggplacering på pekskärm sker i två tryck | Ett finger ger ingen förhandsvisning som muspekaren gör. Med ett enda tryck skulle spelaren betala för en plats den inte har sett konturen på. |
| 10 | Startskärmen hoppas över efter "Spela igen" via sessionslagring | Omladdning är det enklaste sättet att börja om från ett rent tillstånd. Utan markeringen skulle spelaren få trycka "Starta" inför varje ny match. |
| 10 | Balansmålen är enhetstester (`balance.test.ts`) | En ändring i `src/data/` som bryter matchlängden eller försvaret mot första vågen syns direkt, utan att någon behöver spela. |
| Efter MVP | Figurerna byggs med kod i Blender och blir spritesheets | Spelet är 2D i Phaser. Kod i stället för handritade bilder gör figurerna parametriska: en ny ras eller enhet är en ny konfigfil. |
| Efter MVP | Cycles på processorn, inte EEVEE | EEVEE kräver grafikkort, som molnmiljön saknar. Cycles ger dessutom samma pixlar varje gång med fast frö. |
| Efter MVP | Konfigfilerna är TOML | Går att kommentera, och Python läser dem utan extra paket. |
| Efter MVP | Lagfärgen läggs på via en mask, inte genom ett spritesheet per lag | Ett spritesheet räcker för hur många lag som helst. Användarens beslut 2026-11-13. |
| Efter MVP | Lagfärgsdelarna renderas grå, inte vita, och färgas i linjärt ljus | Mätt mot direkt rendering halverade det felet, till 2–3 % per pixel. |
| Efter MVP | Bilderna renderas i dubbel upplösning | Användaren tyckte att figurerna såg pixliga ut. På skärmar med små pixlar visas då varje bildpunkt skarpt i stället för uppförstorad. |
| Efter MVP | Sigill är former i en konfigfil som läggs på ytor som geometri | Samma sigill passar sköld och mantel, och delar i lagfärg följer masken utan särskild kod. |
| Efter MVP | Figurens delar fästs stelt vid benen, utan mjuk skinning | Figuren består av hårda lågpolydelar. Stel bindning ger inga förvrängda ytor och behöver inga vikter; lederna täcks av kulor. |
| Efter MVP | En pose anger riktningar i figurens rum, och animationer utgår från enhetens stående pose | Samma animation passar alla raser och enheter, oavsett proportioner och vad de bär. |
| Efter MVP | Lagfärgen läggs på när spelet startar, som en färgad atlas per spelare | Phaser kan tona en bild, men en toning multiplicerar hela bilden. Att rita ett tonat lager ovanpå varje enhet ger två bilder per enhet och en ljus kant där lagren möts. En färdig atlas per spelare ger en bild per enhet, exakt färg och ingen kostnad per bildruta. Priset är minne: en textur per spelare. |
| Efter MVP | Attackanimationen följer enhetens nedkylning i stället för en egen klocka | Simuleringen delar ut skadan i samma steg som hugget beslutas. Animationen börjar därför där hugget träffar och laddar upp inför nästa, så bild och skada hänger ihop utan att simuleringen ändras. |
| Efter MVP | Spelets atlas är i enkel upplösning och utan inbakad skugga | Dubbel upplösning med skugga gav 11 MB att ladda före startskärmen. Spelet ritar ännu i skärmens grova pixlar, så dubbel upplösning syns inte. `atlas_scale` höjs när spelet ritar i skärmens verkliga upplösning. |
| Efter MVP | En grupp ställer upp sig på varannan ruta | På en ruta som är 64×32 pixlar står grannar på angränsande rutor bara 16 pixlar isär i höjdled. Varannan ruta ger rader och led som går att läsa, utan att ändra hur enheter tar plats i strid. |
| Efter MVP | Storlek anges per klass i rutbredder, och figuren skalas som helhet | En figur som anger sin egen storlek glider isär från de andra. Med klasser är förhållandet mellan arbetare, krigare och byggnader bestämt på ett ställe, och en ny figur kan inte bli fel. |
| Efter MVP | Kollisionen är mjuk och bygger vidare på rutorna | Enheter står redan på var sin ruta när de stannar. Radier under en halv ruta gör att rutlogiken står kvar orörd, och en knuff som är långsammare än gångfart kan aldrig låsa en trängsel. |
| Efter MVP | Anfallare som inte får plats väntar längre ut | Förut ställde de sig på samma ruta som en annan anfallare. Med kollision skulle de knuffas därifrån, hamna utom räckhåll, gå tillbaka och knuffas igen. |
| Efter MVP | Gångens bildrutor stegas efter sträcka, inte tid | En fast takt passar bara en fart. Efter sträcka står fötterna stilla mot marken för alla raser och farter, utan att något behöver ställas in per enhet. |
| Efter MVP | Svårighetsgraden är ett namn i datorspelarens minne; inställningarna slås upp i `AI_LEVELS` | Tillståndet förblir rena data som går att kopiera och jämföra, och två datorstyrda sidor kan ha olika nivå i samma match. Det är så nivåerna mäts mot varandra |
| Efter MVP | Ingen nivå får resurser eller rabatt | GDD:ts princip att datorspelaren spelar med spelarens regler gäller alla nivåer. Det som skiljer är antal arbetare, arméns storlek och vågornas tid och storlek |
| Efter MVP | Nivån sätts med `setDifficulty` när "Starta" trycks, inte genom att spelet skapas om | Spelet skapas innan startskärmen visas, eftersom kartan syns bakom den. Före första steget har nivån inte påverkat något, så den kan bytas; efter det vägrar funktionen |
| Efter MVP | Datorspelaren växer efter klockan, inte efter hur det går för den | Ett fast schema är lätt att läsa i datafilen och ger samma match för samma frö. Att den växer också när den ligger under är avsikten: det är det som håller trycket uppe |
| Efter MVP | "Trä i överflöd" är ett minne (`woodSurplus`) med två gränser | Med en enda gräns skulle arbetarna gå fram och tillbaka mellan skog och åker varje gång lagret passerade den |
| M1 | En order får sitt steg när den ges, inte bara sin tur | Med bara turen skulle en order utföras mellan 200 och 400 ms efter att den gavs, beroende på var i turen den gavs. Med steget är det alltid 8 steg, 400 ms |
| M1 | Förhandssvaret på en order ges genom att utföra den på en kopia av spelläget | Varje ordertyp prövar sina villkor mitt i sitt utförande. Att dela upp alla tolv i "pröva" och "utför" vore en stor omskrivning med risk att de två glider isär. En kopia kostar 1,7 ms med 400 enheter, och en spelare ger några order i sekunden som mest |
| M1 | En order som skulle avvisas nu skickas inte | Spelaren får samma besked som mot datorn, direkt. Läget kan ha ändrats om 400 ms, men då får spelaren ge ordern igen |
| M1 | Varje meddelande upprepar de turer som inte är bekräftade | Då behövs ingen särskild begäran om omsändning, och inget antagande om att förbindelsen levererar säkert eller i ordning. Supabase Broadcast gör inte det |
| M1 | Turerna ligger utanför `GameState` | Spelläget ska vara detsamma hos båda spelarna; vad den ena har hunnit ta emot är det inte. Kontrollsumman gäller därför bara spelläget |
| M1 | Spel mot datorn går genom samma kö, med fördröjningen 0 | En väg in för spelarens order, inte två. Alla befintliga tester prövar därmed också kön |
| M2 | Värdens spel behålls när spelen har glidit isär | Två spelare kan inte avgöra vem som har rätt. En bestämd regel gör att båda gör samma sak utan att förhandla |
| M2 | Hela spelläget skickas, inte skillnaden | Skillnaden kräver att båda först jämför allt. Spelläget är 86–184 KB och skickas bara när något har gått fel |
| M2 | Värden står stilla tills den andra har bekräftat | Då är det spelläge som skickades fortfarande värdens när det kommer fram, och det kan skickas igen oförändrat |
| M2 | Epoker i stället för att rensa kön av meddelanden | Meddelanden kan komma sent och i fel ordning. Ett nummer på varje omsynkning gör att en gammal kontrollsumma känns igen var den än dyker upp |
| M2 | Spelläget byts på plats (`adoptState`) | Bilden och inmatningen håller i spelet och dess karta. Ett nytt objekt hade krävt att alla som håller i det gamla fick veta det |
| P | Nåbarheten räknas ut som regioner, en gång per rutnät | En vägsökning till ett mål tog 0,41 ms, varav 0,32 var att söka igenom hela kartan efter vad enheten når och 0,04 själva vägen. Svaret är detsamma för alla i samma region |
| P | Ett tak på sökningar per steg, med de som väntat längst först | En armé som får order söker annars alla sina vägar i samma steg (232 ms med 400 enheter, mot 50). Utan turordning hade de sista i listan aldrig fått söka när fler än taket vill |
| P | Sökningarna görs sist i stridssteget, inte när enheten står på tur | Turordningen kan bestämmas först när alla som vill söka är kända |
| P | En enhet behåller sin väg mot ett mål som står kvar | Den sökte annars om två gånger i sekunden och fick samma väg. Villkoret att vägen går att gå behövs: annars märker den inte att målet har murats in |
| P | Sikten räknas om varje steg, men en rad i taget | Planen föreslog att räkna om bara för enheter som bytt ruta, eller vartannat steg. Det hade krävt att sikten mindes vem som såg vad, eller ändrat spelet. Radvis ger samma resultat nio gånger snabbare |
| P | Rutnätet sparas inte mellan steg (planens P4) | Att räkna ut hindren kostar 0,09 ms. Vinsten väger inte upp risken med en uträkning som inte kastas bort i tid |
| B1 | En bana är en uppsättning värden för kartgeneratorn, inte ett nytt begrepp i simuleringen | Generatorn tog redan sina värden som argument. Simuleringen behöver inte veta vilken bana den spelar, och spelläget och kontrollsumman är oförändrade |
| B1 | Granheden är samma objekt som `MAP_GEN_CONFIG` | Då kan ingen ändring av banorna råka ändra den karta som alla äldre tester och frön bygger på |
| B1 | Fröet lottas i `main.ts`, inte i simuleringen | `src/sim/` får inte använda `Math.random`. Lotten är det enda i matchen som inte följer av fröet, och den dras innan det finns ett spel |
| B1 | I testläge lottas inget frö | Nära två hundra webbläsartester räknar med kartan från frö 1. Lotten prövas i stället som en ren funktion (`chooseSeed`) med slumpen som argument |
| B1 | Byte av bana på startskärmen laddar om sidan | Spelet och dess bilder byggs kring en karta. Att bygga om dem på plats vore en ny väg in i varje vy; omladdningen är samma väg som "Spela igen" redan går |
| B1 | Banan väljs med en knapp som bläddrar, inte fyra knappar | Fyra knappar med så långa namn som "Bärnstensdjungeln" får inte plats på en rad på en telefon, och fler banor ska kunna läggas till |
| B1 | Kartans nummer visas på slutskärmen, och "Samma karta" spelar om den | Det är när matchen är över som spelaren vet om kartan var värd att spela igen. Numret tillsammans med banans namn räcker för att öppna samma karta på en annan enhet |
| R0 | En ras räknar upp typer, den äger inte deras värden | Vad en enhet eller byggnad kan och kostar står redan i `UNIT_DEFS` och `BUILDING_DEFS`, och logiken läser det därifrån. Att flytta in värdena under rasen hade varit att bygga om tabeller som fungerar, utan att något blev möjligt som inte redan är det. |
| R0 | Rasen ligger i `PlayerState`, inte bara som ett argument till `createGame` | Vinstregeln och datorspelaren behöver den under hela matchen, och i tillståndet kommer den med i kontrollsumman, så att två spelare som valt olika märker det på första steget. |
| R0 | Huvudbyggnaden är "den byggnad rasen börjar med", inte en flagga på byggnaden | Regeln var redan sådan (`START_CONFIG.building`); nu frågas den per sida. En flagga i `BUILDING_DEFS` hade varit en andra källa till samma sak. |
| R0 | Byggmenyn fick inget eget urval per ras | Den visar redan vad den markerade enheten kan bygga. Ett filter till hade aldrig tagit bort något, eftersom ett test håller en ras enheter till dess egna byggnader. |
| R0 | Bilderna står kvar per typ (`CHARACTERS`, `BUILDING_ART`); bara vilka som laddas går efter rasen | En typ hör till en ras, så tabellen per typ är redan per ras. Laddningen går efter matchens raser för att en match mellan björnar inte ska hämta tigrarnas bilder när de finns. |
| R0 | Testerna prövar begreppet med påhittade raser som läggs in i `RACES` under testet | Med en enda ras kan inget test skilja "går efter rasen" från "går efter allt som finns". Raserna tas bort efter varje test och finns inte i spelet. |
| F1 | Stenmur och Stentorn är uppgraderingar i `UPGRADE_DEFS`, inte nya byggnadstyper | En ny typ ("stenmur") hade behövt en egen plats i byggmenyn, i vägsökningens murregler, i datorspelaren och i varje test som räknar upp byggnader, och ett kommando för att byta en palissad mot den. Som uppgradering går de genom Smedjans kö, som redan finns |
| F1 | En byggnads hela liv lagras i `Building.maxHp`; skada, räckvidd och rustning räknas ut vid användningen | Livet läses av rena funktioner i gränssnittet som inte har tillståndet (livstaplar, lagningsknappen, markeringspanelen), och det nuvarande livet måste ändå skalas en gång när uppgraderingen blir klar. De andra tre läses bara där `state` redan finns |
| F1 | Stenutseendet är fler bilder i samma atlas, inte en egen atlas | Byggnaden byter då utseende genom att byta bild, vilket `EntityView` redan gör mellan byggstadier, och lagfärgningen och laddningen per ras behöver inte veta om det |
| F1 | Utseendet är ett eget begrepp (`looks`) vid sidan av varianterna | En variant säger hur en mur står i sin rad och väljs per del; utseendet väljs per sida. Som en enda lista hade muren behövt sex varianter som koden plockade isär igen |
| F2 | Läkning och byte är förmågor i `BUILDING_DEFS` (`heals`, `trades`), inte regler för typerna `ortstuga` och `bytesbod` | Logik, panel, ring och datorspelare frågar efter förmågan, som de redan gör för `attack`, `work` och `researches`. En annan ras egen läkande byggnad blir då en rad data |
| F2 | Läkningen ger hela poäng efter stegets nummer, utan räknare per enhet | Liv är heltal överallt. En räknare per enhet hade varit ett nytt fält i tillståndet och i kontrollsumman; stegnumret ger samma takt utan det. Priset är att första poängen kan dröja upp till en halv sekund |
| F2 | Flera läkande byggnader ger den högsta takten, inte summan | Godkänt av användaren. Annars vore tio stugor runt en port en ogenomtränglig försvarslinje |
| F2 | Bytet är ett eget kommando, inte en "träning" eller "uppgradering" med noll tid | Det ska inte ha kö, förlopp eller avbryt. Ett eget kommando är också det enda som håller i lockstep utan specialfall |
| F2 | Panelen bygger bytesknapparna ur resurslistan: en knapp per par | Med två resurser blir det två knappar. En tredje resurs ger sex utan ny kod |
| F2 | Ringen för räckvidd väljs i `reachRing` (`visuals.ts`): skjuter eller läker | Markering och placering ritade samma ring på två ställen med var sin kopia av villkoret; nu frågar båda samma funktion, och färgen följer vad ringen betyder |
| F2 | Datorspelaren bygger varken Örtstuga eller Bytesbod | Ingen av dess sökningar efter byggnader träffar dem, och ett test i `ai.test.ts` håller det så. Att lära den läka och byta ändrar balansen på alla banor och nivåer och är en egen fas |
| F1 | Datorspelaren köper inte Stenmur och Stentorn | Den bygger inga murar, och med torn av sten hade balansen mot den behövt mätas om på alla fyra banor och tre nivåer. Att den inte köper dem gör att fem hela matcher mellan två datorspelare slutar på samma steg med samma kontrollsumma som före fasen |
| R1a | Tigrarna är egna typer (`glodklo`), inte björnarnas typer med en rasfaktor | Logiken läser värden per typ och behöver då inte veta något om raser. Namn, bilder, menyer och uppgraderingar hänger redan på typen. En faktor per ras hade behövt läsas på varje ställe som i dag läser `UNIT_DEFS` |
| R1a | En tigertyp skrivs som en kopia av björnens med skillnaderna utskrivna | Då syns det i datan vad som skiljer, och en ändring av till exempel priset på björnarnas soldat följer med till tigrarna tills någon bestämmer annat. Ett test jämför fält för fält |
| R1a | Samma fem uppgraderingar, med tigrarnas typer tillagda i listorna | Godkänt av användaren. Inga nya uppgraderingstyper, ingen ny kod i forskningen, och Glödhärden får samma knappar som Smedjan |
| R1a | Klanvalet laddar om sidan, som valet av bana | Start, bilder och datorspelare byggs kring matchens raser. Samma väg som redan finns och är prövad |
| R1a | Två knappar som bläddrar, inte en rad knappar per klan | Samma mönster som banan. Fyra klaner ska få plats på en telefon utan ny layout |
| R1b | Balansen ställs in med ett enda värde (Gnistkastarens liv 45 → 50), inte med Glödklons | Glödklons liv, skada och slagtakt ligger intill trösklar: 5 liv till (ett slag mer att tåla från en Ramkrigare) ger 78 % vinst i stället för 44, och 5 % tätare slag 59 %. Gnistkastarens liv flyttar bara tröskeln mot Ramkastarens kast (sju i stället för sex) och ger 48 % |
| S1 | Tigrarnas torn och hydda skriver ut sina egna värden (`attack.damage: 9`, `heals.hpPerSecond: 2`) ovanpå kopian av björnarnas | Samma mönster som för tigrarnas enheter: skillnaden syns i datan, och en ändring av björnarnas torn följer inte med av misstag |
| S1 | Stentornets skada skiljs per byggnadstyp med `FortifyLevel.for`, inte med en egen uppgradering för tigrarna | Uppgraderingen, priset, kön och knappen är desamma för båda raserna (godkänt i fas R1a). Bara ett värde skiljer, och det står på ett ställe i datan |
| S1 | Smedjans knapp visar vad uppgraderingen ger den ras som har byggnaden (`raceWithBuilding`), och namnger rasens egna enheter | Björnar ska se "+4 skada" och tigrar "+3 skada". Tidigare stod "Samlare" på Verktyg också i tigrarnas Glödhärd, fast uppgraderingen gäller Strövare: det är rättat med samma kod |
| S1 | Inget av tigrarnas stridsvärden ändras för att väga upp björnarnas starkare torn | Balansen ligger kvar inom målet över 48 matcher per bana, de två ändringar som prövades gav inget bättre, och fas R2 (bakhåll) stärker tigrarna och kräver ändå en ny mätning |
| R2 | Bakhållet gäller också mot datorspelaren och med dimman avstängd | Datorn är den enda motståndaren som finns, och den ser hela kartan: ett bakhåll som bara gällde krigsdimman hade inte gjort något alls för den som spelar tigrar |
| R2 | En tiger som slår eller kastar syns i 3 s | Annars kunde en Gnistkastare (räckvidd 6) kasta från skogsbrynet på mål som aldrig får se den, och ett torn (räckvidd 6) hade aldrig svarat. Bakhållet ska ge första slaget, inte osårbarhet |
| R2 | "Intill skog" är en av de åtta rutorna runt enheten, prövat varje steg | Enkelt att förklara och att se på kartan. Enheter kan inte stå på en trädruta, så "i skogen" finns inte |
| R2 | Vad som är gömt lagras på enheten (`hiddenFrom`), räknat en gång per steg | `isEntityVisibleTo` frågas för varje enhet av strid, torn och rendering; att leta betraktare vid varje fråga hade kostat för mycket med 400 enheter. Fältet ingår i kontrollsumman, så två spelare är överens |
| R2 | Bakhållet är en egenskap hos rasen (`RaceDef.ambush`), inte hos varje enhetstyp | Det är tigrarnas särdrag och gäller alla deras enheter. Vargarnas flockbonus kan läggas bredvid på samma sätt |
| R4a | Aporna har ingen egen regel; allt som är deras ligger i värden | Godkänt med förslaget. Ekonomin är deras särdrag, och den går att uttrycka helt i fält som fanns: takt, last, byggtid, pris |
| R4a | Åkerns och fiskets takt är byggnadens (`work.secondsPerUnit`), satt per ras | Arbetarens `gatherRate` gäller bara bär och träd. Utan egna värden på Nötlund och Näthydda hade apornas försprång försvunnit så fort bären tog slut |
| R4a | Slungans sten är en egen sorts projektil med egen bild, utan lagfärg | Ett spjut ur en slunga hade sett fel ut. En sten har inget att färga; vems den är syns på vem som kastar |
| R4a | Takten i panelen skrivs med två decimaler | 1,25 avrundat till en decimal blir 1,3, som inte är värdet. De gamla värdena har högst en decimal och ändras inte |
| R1b | Balansen mäts med skript utanför repot, inte med ett test i sviten | 192 hela matcher tar tio minuter på fyra kärnor. Värdet och trösklarna det vilar på hålls av enhetstester i `tigers.test.ts`; själva mätningen står i `progress.md` |
| R1a | Ett långt namn på en kommandoknapp ritas mindre (som sämst 75 %), som beskrivningsraden redan gjorde | "Bygg Djungelgömma" är 151 px brett och knappen har rum för 135 på en dator och 120 på den minsta telefonen. Björnarnas namn fick plats, så raden hade ingen sådan regel |
| R1a | Djuret står i en rubrik över knappen ("Din klan: tigrar"), klanens namn på knappen | "Glödklorna" säger inte att det är tigrar. Båda på knappen fick inte plats på en telefon; rubriken är samma mönster som banans ("Bana: skog och sjöar") |
| R1a | Startskärmen frågar `options.races`, inte tillståndet, efter klanerna | Den skapas före matchen. Med tillståndet som källa visade den fel klan (se ovan) |
| R1a | Startskärmens text krymper där den inte får plats, i stället för att något tas bort | Klanraden tog 52 px till. På 320×568 och 667×375 fick allt inte plats i 16 px; i 13–15 px gör det det. Knapparna behåller 44 px höjd |
| R1a | Tigrarnas byggnader byggs ur björnarnas beskrivningar (`shapes = "bear"` i stilen) | Godkänt: björnarnas former i tigrarnas färger. En egen fil per byggnad läggs till den dag tigrarna får egna former; `load_building` behöver då inte ändras |
| R1a | Taken är bärnstensfärgade, inte tegelröda som i förslaget | Rött är fiendens lagfärg. Med röda tak såg den blå sidans byggnader ut att vara fiendens (prövat på huvudbyggnaden) |
| R1a | En enhet som två raser delar figurbeskrivning för har rasens skillnader under `[race.<namn>]` i enhetens fil | Arbetaren och kastaren är samma rigg och animationer för tigrarna; bara namnet i spelet och farten skiljer. Atlastestet kräver att atlasens fart är enhetens fart i spelet |
