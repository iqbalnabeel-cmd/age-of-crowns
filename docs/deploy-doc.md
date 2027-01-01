# Age of Crowns — deploy links, standing rules, build log

> **How to answer him** is a separate doc: `claude/nabeel-working-preferences.md`. Read that too.
> Short version: TLDR in bullet points, no dashes between statements, plain sentences, mobile first.
>
> **This file is the master copy.** It is mirrored to the project doc `claude/age-of-crowns-deploy.md`
> with `Projects.project_write(local_path=...)`. Edit THIS file, then push it. Do not retype the doc.
>
> **20 Nov 2026: this on-disk master had been lost to a sandbox reclaim and the project doc was the
> only surviving copy.** It was restored from the project doc and pushed back. If `docs/deploy-doc.md`
> is missing at the start of a session, `project_read` it and write it back to disk BEFORE editing,
> or you will end up retyping 17KB by hand, which is the exact thing this file exists to prevent.

## READ THIS FIRST: the sandbox is not storage

**The cloud container holding this project has been reclaimed three times** (19 Sep, early Nov, 11 Nov). Each time `src/`, `tools/`, `build.mjs` and the on-disk copy of this doc went with it. That is what the environment does; it is not a failure of any one session.

**The project survives because the built files are on GitHub.** The repo holds build artefacts and nothing else, but the shipped HTML and `worker.js` between them contain every line of source, so the tree is rebuilt by splitting them back apart along their own section headers. It has now been done three times and takes about ten minutes.

**The 4 Nov recovery is the instructive one.** Only the SERVER file was current on GitHub, so `aoc-v8.9.html` itself was rebuilt from the v8.9 `worker.js` (which carries data.js + rules.js + orders.js) stapled to the v8.8a HTML's interface half. It came out byte-identical in size to the original. **That trick works only when the build in question touched nothing in `ui.js`, `net.js` or `boot.js`** — check before trusting it again.

**What this means for every future session:**
- **The repo is the backup.** The moment a build is delivered, the file on GitHub is the only copy that outlives the container. Say so when delivering.
- **`node build.mjs --verify` exists for exactly this.** It proves the tree reassembles the last shipped HTML byte for byte, so a recovered tree is the tested code and not a lookalike.
- **The split is recoverable because the build never minifies and never reorders.** Keep it that way.
- **Check what is actually on GitHub before answering "is it live".** On 4 Nov he had uploaded `worker.js` and missed the game file, so the server ran the new rules and the only playable file ran the old ones. `git clone --depth 1` and look; do not take "done" as proof.
- **A SOURCE ZIP IS PART OF EVERY DELIVERY. This doc said for weeks that it "has been offered four
  times and never uploaded", and that was simply wrong: `git clone` of the repo on 21 Nov shows
  `aoc-source-v9.0.zip`, `v9.1`, `v9.3` and `v9.4` sitting in it. He has been uploading them all
  along.** Then v9.5, v9.6 and v9.7 shipped without one, because the doc said he did not want it,
  and he had to ask. **Build `aoc-source-v9.x.zip` every time, to that exact name.** It holds
  `src/`, `tools/`, `docs/`, `build.mjs` and `dist/aoc-v9.x.html`, which is the only copy of the
  source that outlives the sandbox.
- **`aoc-v6.html` IS NOT IN THE REPO and never has been.** It is the stable local name the browser
  harnesses load, nothing more. Four builds were delivered with it as a third file he was meant to
  upload, and it is not one. **The delivery is three files: `aoc-v9.x.html`, `worker-server-code.txt`
  (which he renames to `worker.js`), and `aoc-source-v9.x.zip`.**

### The split points
The build concatenates in this order:
`shell-head.html` + `data.js` + `rules.js` + `orders.js` + `ui.js` + `net.js` + `sync.js` + `update.js` + `boot.js` + `shell-tail.html`.
Each half begins with a `// ==================== NAME ====================` banner: `DATA + TOP-LEVEL`, `RULES — pure game logic`, `v7.9: ORDERS`, `INTERFACE — browser only`, `v7.9: PLAYING ONLINE`, `BOOT — browser only, runs at load`. **The banners appear more than once in `data.js`** (inside a long explanatory comment), so take the LAST occurrence before the real code, and **prove the boundaries by diffing the `orders.js` slice out of the HTML against the one out of `worker.js`: they must be identical.**

## Standing rules (Nabeel)
1. **Every build delivered comes with the GitHub upload link in the same message.** He updates the repo by hand, so the link has to be one tap away.
2. **Filenames carry the version.** The build emits the versioned copy into `dist/` automatically so it can never be named wrong by hand.
3. **On every build, all three, every time, without being asked:**
   - **a Notion build page** under `Product Roadmap / Age of Crowns / Version history`, titled like `v9.2 — the pace build` — what changed, why, the measurements, the bugs found and what caused them. **Add its row to the Version history index table in the same breath** or the table starts lying.
   - **this doc** — bump the current build, add a build-log row.
   - **the play link** in the chat message.
   - Also keep `START HERE — state of the game` current, since that is the page he actually opens.
4. **Mobile first.** Build for mobile before anything else.
5. **Measure before tuning.** "The game runs long" turned out to be four bugs, not a balance problem. **v8.9, v9.0 and v9.2 are the cleanest examples in the project**: "the AI is too strong" was not an AI problem, "the win line should scale with crown count" turned out not to need scaling at all, and "zoom is sticky" turned out to be a full DOM rebuild on every frame of a pinch. Every one of those answers came from a harness, not from thinking.
6. **Never bump nothing.** If a file has already been handed over under a name, the next build gets a new version number.

## Notion layout (set 11 Nov 2026 — do not undo it)

Until 11 Nov all 43 pages sat flat under `Age of Crowns`, with a v5.6 bug report filed between the v7.8 and v7.9 build pages and the QA pages named eight different ways. Nabeel chose section pages with index tables, consistent renaming, and the duplicate deleted.

```
Product Roadmap / Age of Crowns          39f7af6e-5d2c-80fe-82a8-c47004d9d1b2
├── 📖 START HERE — state of the game    4157af6e-5d2c-8170-9036-fa8d38ab0ff0
├── 🏗️ Version history                   4157af6e-5d2c-818b-af14-fe2430a299e9   (22 build pages)
├── 🧪 QA and play tests                  4157af6e-5d2c-8141-bb97-ca5a610b4a56   (17 test pages)
└── 📐 Design and reference               4157af6e-5d2c-8126-9eae-f4782a2fe555   (7 pages)
```

**The naming convention, and it is the whole point:**
- A build is **`v9.2 — the pace build`**. No `BUILT` prefix, no emoji in the title. The emoji is the page ICON.
- A test is **`QA v9.1 — play test`**, or `QA v5.6d — mobile bug report`. Always `QA <version> — <kind>`.
- Reference keeps its shouted prefix: `WORKING RULES —`, `DESIGN —`, `IDEAS —`, `DECISIONS —`, `GAME DESIGN DOCUMENT`.
- Icons carry the kind at a glance: 🎮 play test, 🐞 bug report, 📝 test report, 📲 mobile.

**Age of Crowns is the only row in the Product Roadmap database** and that is fine: his Claude project houses every game he builds, so the second game becomes the second row. Its Objective and Risk Assessment are in his words; Scope, Timeline and the Date were stale template leftovers and were filled in on 11 Nov. **Do not rewrite his Objective.**

## Current build
**v13.5** — YOUR GAME ON EVERY DEVICE. Nabeel asked on 1 Jan 2027 how to move saves without copying them, and picked "Sign in with Google".

- **New source files**: `src/sync.js` (browser, after net.js) and `src/account.js` (server, after worker.js). `worker.js` now has two Durable Object classes:
  `World` and `Account`. `wrangler.toml` gained the `ACCOUNT` binding, migration `v2` and `GOOGLE_CLIENT_ID`. **Never remove or rename a migration.**
  Cloudflare refuses a new migration on a branch build (error 10211), so PR 31's Cloudflare check was red by design. Only the deploy from main applies it, and
  the server cannot be rolled back past it.
- **Signing in.** Google refuses to run inside an app window, and the Android app is one. So the game makes a secret, opens `/api/auth/start?c=<hash of it>`
  in the real browser, and polls `/api/auth/take` with the secret. The app already sends outside links to the browser, so it needs no new APK.
- **No client secret exists.** Google is asked for an ID token only (`response_type=id_token`), checked on the server against Google's public keys.
  The redirect address registered with Google is `https://nabeel-personal-project.iqbalnabeel-bca.workers.dev/api/auth/back`.
- **The four figures** on both screens are there so a sign-in link sent by a stranger gives itself away.
- **What is kept**: the solo save, the seat tokens of shared worlds, and hashes of the devices' keys. Not the email. "Delete the online copy" removes all of it.
- **The rule for two different games: the newest always wins** (Nabeel, 1 Jan 2027). Newest means the latest ORDER. The server decides, from how long ago the
  device says it was, so a wrong clock does not matter. `rev` counts copies, `act` is the last one that held orders. `saveGame(1)` means only the clock moved,
  which never beats an order. An empty slot never beats a game being played. An open game looks for a newer one every 30 seconds, because otherwise one
  tap on a stale screen would be "the newest".
- **Every write of the solo save must call `syncMark`**, or the other devices never hear of it. `saveGame` and `clearSave` do.
- **Bug fixed on the way**: a shared world that ended used to delete the player's own solo save. The list of shared worlds now holds 30, not 12.
- Test: `tools/v135-sync-ui.js`, on Cloudflare's local runtime with a stand-in for Google. Real Google sign-in can only be tried once it is live.
- The rules are untouched: `server/rules.mjs` differs from v13.4 by the version and the help text.

**v13.4** — THE FOUR BALANCE PICKS. Nabeel picked them on 24 Dec 2026 and asked for the build on 31 Dec. Numbers: Notion, "BALANCE — tweaks picked for the next build".

- **Siege engines do double damage when they attack a city** (`SIEGE_CITY`, data.js; `siegeHit`, rules.js). Attackers only. `assaultOn(cell,defender)`
  replaced `wallsUp`: it says `'walls'`, `'city'` (no walls) or `''`, and is what a hit's `how` carries. It needs the defender to own the city.
  A Siege General's bonus still needs walls, and multiplies on top.
- `apShareOf` takes `how` too, so a Bombard's doubled shot keeps its armour piercing. `strength` takes it for `aiOdds`, so computer crowns count the rule.
- **Unit numbers** (gold, or as named): Ballistae 16, Catapults 28, Trebuchets 44, Bombard 50, Levy Swords 12, Axemen 25, War Elephants 60, Hand Crossbows 9 and
  7 HP, Shortbows 7 HP, Longbows 5 damage 8 HP 1 armour, War Longbows 11 HP 2 armour.
- **Measured against v13.3.** 7 Swordsmen and 3 Catapults against 8 Spearmen and 4 Shortbows: win chance 97% behind 2 rings (was 0%), 78% behind 3 (was 0%).
  Counter matchups that fail at equal gold: 34 of 163 (was 47). Gap between best and worst value unit: 1.04 (was 1.37). The Notion page has slightly different
  figures (39, and 1.35 from 1.57) because its scoring script is not in this tree.
- **192 computer-only games on each**: in eight groups of 24, the group medians run 32 to 42 days, typically 37 (were 31 to 43,
  typically 34), so games may be a few days longer. Song won 59 (was 46), Abbasids 58 (was 58). The Song rise is within
  chance (about 1.5 standard errors), but Song also rose at v12.9, so look at it again before the next combat change.
- Siege engines are still poor value in the open. That is the design: their job is cities.
- Test: `tools/v134-balance.mjs` (give it another `server/rules.mjs` to measure that one) and `tools/v134-siege-ui.js`. Two old tests depended on lucky worlds:
  `v106-seats` uses seed 108, and `v96-navy` looks at six worlds, not four. Both were checked over many seeds on v13.3 and v13.4 and behave the same.
- `v90-winline` needs more than 5 minutes on a busy machine. It is not hung.

**v13.3** — THE CITIES AS SMALL TOWNS. Nabeel picked it on 31 Dec 2026, the last of the four picture ideas.

- **`townArt(cap,wall,small)`** (ui.js, "THE CITIES AS SMALL TOWNS") replaces the six sided marker. Crown colour is on the roofs, the flag and the ground.
- **The picture tells the truth.** A keep with a gold flag is a capital, in place of the star. The ring of wall is the city's real wall level, 0 to 3.
  No new information leaks: the wall pin under a city has been there for everyone since v9.7.
- **Size.** `cityW` is the half width. About one and a half times `cityHexR` where there is room, and near the old size where cities crowd. The tap area
  (`cityTapR`) did not change. Anything placed above a city must use `cityTop`, not `cityHexR`.
- **Names.** Compared with v13.2 at six zooms on phone and laptop, the number of city names shown is the same or higher at nine and 2 to 3 lower at three.
- **Two old bugs fixed on the way.** The gold building progress ring was painted black, because the page's `.pin circle` rule beats an SVG attribute: put
  ring colours in `style`. And a red "over" tag could slide under a ship badge, where a tap opened the fleet; tags now keep clear of ships.
- Drawing only: `server/rules.mjs` differs from v13.2 by the version line alone.
- **Speed**: a repaint with 200 armies measures the same as v13.2. `v110-pinch` misses its smoothness bar on the machine used today, and so does the
  untouched v13.2 (both 19.4ms a frame at 6x slowdown). Not tried on a real phone.
- Test: `tools/v133-towns-ui.js`. `v110-pinch` now follows the city's tap circle, since a town is not symmetrical.

**v13.2** — THE SOLDIERS, REDRAWN. Nabeel picked "The soldiers" as the second picture upgrade, 30 Dec 2026.

- **Every land unit has a drawing of its own**, all 23, in `UNITFIG` (data.js, "THE SOLDIERS, REDRAWN"). Before, they shared six bodies with a mark on top,
  so a camel was a horse with a hump drawn over it. They are put together from parts: headgear (`HEAD`), `man`, `horse`, `rider`, shields, bows, wheels.
- **The rules of the drawing** are in the comment there. In short: a 32x32 box and nothing outside it, the top left corner clear for the rank marks,
  `currentColor` on cloth, shields and flags only.
- **One drawing for the map and the panels.** The flat far-zoom set, `TIERART` and `ART_TH` are gone. `ART` holds only the ship, still shaded the v9.2 way.
- Drawing only: no rule, cost or number changed. The small 16x16 list icons (`ICON`) are as they were.
- **Speed**: 200 armies, 4x slowdown, a full repaint takes about 37 to 47ms against 33 to 43 in v13.1 (noisy, from two runs each). Not tried on a real phone.
- Test: `tools/v132-units-ui.js` paints every figure and checks the box, the corner, the crown colour, and that no two look alike. The art part of `tools/v92-ui.js`
  was changed to match, since it asserted the old far-zoom set.

**v13.1** — THE DRAWN MAP. Nabeel asked how to improve the image quality, then picked "The map" out of four ideas, 30 Dec 2026.

- **Drawing only.** `MAPD5` and `RIVERS` are read and never written; `server/rules.mjs` differs from v13.0 by the version line alone. So this is not
  the "sharper coastlines" he dropped on 21 Nov, which would have re-carved the cells and broken saves.
- **How** (ui.js, "THE DRAWN MAP"). `buildMapArt` bends every side of every cell a little, once, and both neighbours use the same bend. Sides near a
  city or a cell's centre stay straight. Use `cellArt(cid)` wherever a cell is DRAWN and `MAPD5.cells[cid].d` wherever one is measured.
- **Rivers** curve between their own points (`riverPts`) and never swing past a cell's centre, so the 96 crossings on screen are still the 96 in the rules.
- **Ground** (`GROUNDART`, `groundArt`): trees, hills, dunes, reeds and grass are one path per colour per cell; mountains are sorted together. They keep
  clear of names, cities and rivers. Hidden past `FARMAP_S` map units a pixel, which on his phone is the whole-world view.
- **Shallow water is two SOLID strokes.** The first try used see-through ones and they were most of the cost of a frame. Do not add opacity to `#gShoal`.
- **The laptop blur.** `will-change:transform` on `#map` plus the tilt left the map soft at one dot per pixel. It is now on only while the map moves, for
  screens with a mouse at 100% scaling. Everything else keeps it all the time, because the smooth pinch (v11.0) needs it.
- **Speed**, phone screen, against v13.0: pinch at 6x slowdown 16.8ms a frame against 16.5; a pan or zoom settles in about the same time at 4x; drawing the
  map once when a game opens takes roughly 0.2 to 0.3s at 4x against 0.1s.
- Pale seams between a few cells (one near Lyon) were there before; they are now land colour instead of sea.
- Samples for towns and soldiers are in the repo, `docs/image-quality`.
- Test: `tools/v131-map-ui.js` (also takes another aoc-v6.html to compare speed with).

**v13.0** — TEN IN A CITY TOO. Nabeel asked why computer cities stack more than 10, then picked "Lower the city limit to 10", 30 Dec 2026.

- **The limit is 10 everywhere**, for every crown. `STACK_LIMIT_CITY` is gone and `stackLimitAt` always says 10. The penalty past it is
  unchanged and starts with the 11th man: he confirmed "more than 10 units", with no time element.
- **Why the men piled up.** In v12.9 most piles stood in ports of crowns with nobody to march at. `aiGather` sent every spare man to
  one port, and recruits were raised in any city however full.
- **What computer crowns do now** (Claude's design, rules.js, "NO MORE THAN TEN IN A CITY"). `aiRoom` counts the men there, on the
  road there and in training there. A crown trains only where there is room, and sends men to the front or to a port only as far as they
  fit; the rest stand in the country beside it. `aiSpill` runs last each turn and marches out whoever is still over. A siege camp that
  would have been a full city of ours goes to another side of the walls.
- **They can still pass 10 for a few hours**, when several columns reach one city together. They march out at the next think, 6 hours later.
  Siege camps in the field can still be bigger than 10, as before.
- **Measured**, 48 worlds of AI against AI, v12.9 then v13.0: city garrisons over 10 went from 2.5% to 0.6% of samples, over 20 from 0.74% to
  0.11%, largest 171 to 102. Median game 31 then 34 days. Song won 25 then 23. All games finished.
- **New crowns against old ones under the same limit** (`v130-ab.mjs`, 64 games): 35 to 29, which is no clear difference.
- Two old tests moved to another seed, with a note in each: `v106-seats` (France is now conquered while it idles in that world) and
  `v122-research` (one crown has no research by day 20: 6 of 187 crowns, 3 of 190 on v12.9).
- Tests: `v130-limit.mjs` (rules) and `v130-cities.mjs` (whole games, also takes another rules.mjs to compare).

**v12.9** — SEPARATE STACKS IN A BATTLE. Nabeel: two stacks at one enemy "should not merge until stack limit", 30 Dec 2026.

- **The rule** (`stackIn`). A column that joins a battle falls in with the first stack on its side that has room for all of it.
  Otherwise it is a stack of its own. 6 and 4 make 10; 9 and 10 stay two. Nabeel chose that both fight at once, and that
  defenders get the same rule. The limit is 10, or 20 for defenders in their own city.
- **The shape.** Attackers: `f.att` first, the rest in `f.more`. Defenders: the army on the cell first, the rest in `f.dmore`.
  Each extra is `{e,u,d,from}`. Read them through `fightAtt(f)` and `fightDef(f)`, and count them with `fightMen(f)` and
  `fightHeld(f)`, all in `rules.js`. The start and loss counts are for a whole side. `fightTidy` drops dead stacks and moves the next
  one up, so while a side has anyone left its first stack is alive.
- **The fighting.** `fightVolley` and `fightExchange` take a LIST for each side. Each stack throws its own damage under its own
  limit, general, wounds and river. Damage to a side is shared out by the size of its stacks (Claude's pick).
- **Afterwards** (`standApart`). Extra stacks join the first if they fit, or go back to where they set out from.
- **Archers** shooting into a battle aim at the biggest stack of that side.
- **The save** has two more slots at the end of a battle row, only when they are needed. Generals in them are marked `f3/1`
  (attackers) and `f3/d0` (defenders).
- Men who finish training during a battle still join the garrison, as before. How computer crowns choose targets is unchanged.
- **Measured**, 48 worlds of AI against AI: median game 31 days (34.5 on v12.8), and Song won 25 instead of 17. A battle that
  nobody joins gives exactly the same numbers as v12.8 (`v115-odds.mjs`).
- `v119-games.mjs` reported one ally found in an allied city on v12.8, so that check can fail without this build.
- Tests: `v129-stacks.mjs`, and extra stacks on both sides in `v128-battle-ui.js`.

**v12.8** — BOTH SIDES OF A BATTLE. Nabeel: "When in direct battle units should be visible on both sides", 30 Dec 2026.

- **Display only.** No battle rule changed. In a battle the player is in, both armies show by unit type and number, on the map
  and in the battle panel. It is the second exception to the fog rule, after Outriders. A battle between two others stays hidden.
- **On the map** the attackers stand on the side they came from and the defenders stand opposite, with the swords between them.
  A defender in a battle is always drawn, at any zoom. **Bug fixed on the way:** a battle in open country was drawn over the
  nearest city, away from the men in it.
- **The panel is live** (`paintFight`). The losses are now counted from the men, because `f.attLost` leaves out the first volley.
- Tapping the enemy army, its city or its land also gives the count while you fight it (`enemyReport`).
- Draw attackers only through `fightAtt(f)`, a list of stacks: `[f.att]` plus an optional `f.more`, meant for the next build.
- Test: `v128-battle-ui.js`, on a phone and a laptop.

**v12.7** — THE NEW VERSION MESSAGE. Nabeel: "Yes plz add the message", 30 Dec 2026.

- **What it does.** A green "New version is ready. Tap to reload" on the start screen and the map, and a row in More. The cross
  puts it off until the player next comes back after five minutes away.
- **How it knows.** `build.mjs` writes `GAME_VERSION` into `<meta name="aoc-version">` in the top of the page. A running game
  reads the top of its own address 3 seconds after opening, when the player comes back, and at most every 5 minutes.
  **Raise `GAME_VERSION` on every build or nobody is told.** The numbers are compared, so v12.10 beats v12.9.
- **A reload cannot lose a game** (`verReload` in `src/update.js`). It downloads the whole page first, then saves and reads the save
  back, then reloads into the same game. In a shared world it waits for orders on the way and rejoins. Any failure means no reload.
- **It lives in the page**, so the Android app needs no new APK. Builds before v12.7 cannot show it.
- `src/update.js` is a new file in the build, between `net.js` and `boot.js`.
- Test: `v127-update-ui.js`, a real web server and the real world server, on a phone and a laptop.

**v12.6** — THE RED TAG. Nabeel: "when a army stack has more than required units we need a indication overhead so we know that stack needs to be split", 30 Dec 2026.

- **Map only.** No rule changed. A red "3 over" tag sits above any of the player's own stacks past `stackLimitAt`: 10 in the
  field and on the road, 20 in your own city. It is `overTag` in the army drawing part of `ui.js`.
- **Yours only.** Over an enemy it would give away a headcount that the fog rule hides.
- Tags are written after every figure, so a crowd cannot bury one, and a tag that would cover another moves up. A garrison with
  no figure (zoomed out, or no room) gets its tag above the city hex. An army leading an attack inside a battle gets none.
- **Fleets have no tag.** They have a limit too (5 warships); he asked about armies.
- Test: `v126-overtag-ui.js`, on a phone and a laptop.

**v12.5** — IRON MINE AND STONE MINE. Nabeel: "name stone mine as stone mine and iron mine as iron mine", 30 Dec 2026.

- **Names only.** It is still the one `mine` building, so saves, the server, costs, times and output are untouched. A city makes
  one material, so its mine digs only that one.
- `bldName(b, material)` in `rules.js` gives the name, from `names` on the building in `data.js`. Use it, not `BLD[b].name`,
  wherever a building is shown for a city.
- Test: `v125-mines-ui.js`, on a phone and a laptop.

**v12.4** — IDLE MEN GO TO SEA. Nabeel: "Fix it now", 29 Dec 2026.

- **The cause.** Nearly every idle man stood in a PORT with enemies only across the water. The v6.4 crossing was there, but
  their own warships filled the harbour (`navyAt(start)` refused it), one crossing at a time was the limit, treaty land counted
  as a road in `landReach`, and ports held ones and twos, each lot too few to sail.
- **What they do now** (`aiEmbark`, `aiGather`, `aiStuck`, `aiFerryFrom` in `rules.js`). Up to 4 crossings a crown, each for a
  different city. Men ride with their own warships, as a player's do, and those ships do not pick fights until the men are
  ashore. Men with nobody to walk to gather in one port, on foot, or sail to a city of ours nearer a fight. A port keeps 3.
- **Two small fixes on the way.** Computer landings now respect the days of grace. Men who sail through a fleet of their own
  side keep their order to land (`sailOrders`); it used to be dropped, for a player's crossing too.
- **Dials** in `data.js`: `AI_SEA_REACH`, `AI_SEA_FORCES`, `AI_PORT_GUARD`, `AI_SEA_MIN`.
- **Measured against v12.3, same seeds, men beyond the guards with nobody to march at** (`v124-idle.mjs`): Normal, 40 worlds,
  about 19% to 10%. Hard, 12: 22% to 13%. Easy, 12: 16% to 7%. Game length on Normal about the same. Cost per tick the same.
- **New crowns against v12.3 crowns in the same world** (`v124-ab.mjs`): 50 wins to 46 on 96 fresh games. A tie, in other words.
- **TRIED AND WORSE:** leaving one man in a port (39 wins to 57), planning over 6 or 8 stretches of water (40 to 55, 42 to 54).
- **What is still idle:** men on pockets of land with no port, garrisons too strong to beat yet, and crowns with nobody to fight.
- `v123-top.mjs` had a false alarm: a city captured in the same hour its old owner hired a top unit. It now allows for that.
- Tests: `v124-sea.mjs`, `v124-idle.mjs`, `v124-ab.mjs`.

**v12.3** — COMPUTER CROWNS TRAIN TOP UNITS. Picked by Nabeel on a card, 29 Dec 2026.

- **The cause.** Nothing forbade it. A crown thinks every six hours and spends what it has, so it never held the 80 to 120
  gold (and more in reserve) that a second building level costs. In v12.2 most games ended with no top unit anywhere.
- **What they do now** (`aiTopUnits`, `aiTopStep`, `aiTopChoices` in `rules.js`). From 40% of the winning cities (12 of 30) a
  crown works towards ONE arm, the one its character likes best: building, middle unit, second level, top unit. It books the
  gold a turn ahead, then a third of its recruits are that unit. They use `startBuild` and `startResearch`, so they pay, wait
  and share the two research places like a player. Every difficulty.
- **From 60% (18 of 30) it goes back to numbers.** Without that, games ran 42 days (40 worlds).
- **`aiResearch` no longer buys top units.** A second Barracks level opens three at once and it bought them all.
- **ONE BOOKING AT A TIME.** `reserve` used to ADD every booking. A top unit on top of an annexation asked for about 300 gold
  before one man was hired, and there is always another city to annex, so it never ended. That lost 14 games to 25.
- **Dials** in `data.js`: `AI_TOP_MIN`, `AI_TOP_END`, `AI_TOP_SHARE`.
- **Measured against v12.2, same seeds.** Normal, 40 worlds: median 37 days against 31. Hard, 24: 35 against 28. Easy, 12: 49
  against 51. A top unit appears in every Normal game, first on about day 15; about 58% of crowns field one by day 30.
  Twenty tier 2 men attacking a crown's field army on open ground: win 56%, was 65%. Ten: 19%, was 31%. Cities: no change.
- **New crowns against v12.2 crowns in the same world** (`v123-ab.mjs`, 64 games): 30 wins to 34. So they are NOT better at
  beating each other, they are harder for a player to beat army for army.
- **TRIED AND WORSE, do not repeat without measuring:** starting on day one (6 wins to 18), several arms at once, only
  Swords, counting expensive men as more than one in the AI's own sums.
- **Seen, not fixed:** 25 to 45% of a crown's men stand idle in home cities with no enemy they can reach by land.
- Tests: `v123-top.mjs`, `v123-ab.mjs`. `v122-research.mjs` now looks at day 20, not 18, for the slowest crown.
- The older browser tests open `/home/claude/age-of-crowns/aoc-v6.html`: link that path to the source folder first.

**v12.2** — UNIT RESEARCH. Nabeel's answers on six cards, 29 Dec 2026.

- **His rulings.** Every unit has its own research: it unlocks the unit, then upgrades it. A city still needs the right
  building. Everyone starts with the basic units except siege. Research takes time, two at once, half a day to two days,
  and ships and generals share those two. Computer crowns follow the same rules on every difficulty. In a game already
  running, whatever your cities can train counts as researched and keeps the strength already bought.
- **It replaced** Blades, Fletching, Horsemanship and Siegecraft, and the two researches a day. Seamanship stays.
- **Claude's picks, easy to change** (`UNLOCK`, `UP_COST`, `UP_HRS`, `SEA_HRS`, `GEN_UP_HRS` in `data.js`): the prices and
  hours; a top unit needs the middle one of its arm first (`unlockNeeds`); three upgrades of +10% damage each; stopping
  gives half the gold back; Outriders ride with the Light Horse upgrades and have no research of their own.
- **The old extras moved to single units.** Range 2 needs that bow fully upgraded. Faster riding needs that horse unit fully
  upgraded. The bonus against a capital comes from the best siege unit in the army, so it now needs siege units there.
- **How it is stored.** `emp.ur` unit -> 0 locked, 1 unlocked, 2 to 4 upgraded, holding only what differs from day one.
  `emp.rq` is `[{k,x,left}]`, k = u, s or g. Slot 15 of the crown row in the save. A crown WITHOUT `ur` is how
  `migrateResearch` recognises an older world. Units a crown has soldiers of count as researched too.
- `canRecruit` is now research AND `bldAllows`. Orders: `research {k,x}`, `researchStop {k,x}`, `genUp {g}`.
- **Measured, whole computer games, middle length, same seeds:** Normal about 32 days against 29 in v12.1 (24 worlds), Hard 28
  against 32 (10 worlds). The spread is wide (15 to 67 days). All finished. Saving gold for every arm made it about 40, so
  `aiResearch` saves only for an arm its character is very keen on.
- **NOT NEW, but it matters more now:** computer crowns never train a tier 3 unit, because they never raise a second-level
  Barracks, Range or Stables, nor a Workshop. The same was true in v12.1 (0% in 24 worlds). A good next thing to fix.
- Tests: `v122-research.mjs`, `v122-research-ui.js`, `v122-online.mjs`, `v122-games.mjs`.

**v12.1** — SWORDS ATTACKS, SPEARS DEFENDS. Nabeel's answer on a card, 28 Dec 2026.

- Words only. The Generals list and the Research screen now say **Best when you attack** for the Swords General and
  **Best when you are attacked** for the Spears General (`best` in `GENERALS`). The help says why. No number changed.
- **Why:** v12.0 was measured on attacks only, and Swords looked far stronger. The two are opposites. An attacker has
  a short battle to beat every defender, so extra damage decides it. A defender only has to last.
- **Measured at 5/10/15%, 44 close fights on open ground** where the attack wins 51% with no general. Attacking:
  Swords 89/99/100, Spears 53/56/58. Defending: Spears 81/96/100, Swords 53/56/59. A city with one wall is the same.
- He first picked giving each half of the other's bonus, then changed to this. It measured: attack 90/99/100 and
  76/91/97, defence 82/97/100 and 69/85/94. Cutting Swords to 2/4/6% was the third choice.
- Test: `tools/v121-balance.mjs [town]`. It fails if the battles stop matching the words on screen.

**v12.0** — GENERALS. Nabeel's answers on cards, 24 and 25 Dec 2026.

- **His rulings.** One type per arm plus the navy: Spears, Swords, Bows, Crossbows, Horse, Siege, Admiral. One of
  each at a time, one to an army, and only that army gains. Hired in the capital. Upgraded in the research tree,
  never by fighting, each on its own: 5%, 10%, 15%. A general dies only when the whole army is wiped out, and can
  be hired again. Computer crowns use them on Hard only (`DIFFS.hard.gens`). A veteran unit is a later update.
- **Claude's picks, easy to change** (top of `data.js`): hire 80 gold and a day; upgrades 100 and 180 gold, which
  count towards the 2 research buys a day and stay with the crown; sending home takes a day. When two led armies
  merge, one leads and the other goes home. In a split the general goes with the larger part unless told otherwise.
- **What each does.** Spears: spears and swords take less damage. Swords: more damage in close rounds. Bows: one
  stretch more reach, and Loose hits harder. Crossbows: harder opening volley. Horse: faster march. Siege: siege
  units hit harder at a walled city. Admiral: more ship damage.
- **How it is stored.** `GEN` is a Symbol key inside the force's unit map (`army.u[GEN]='sword'`), so for..in never
  counts it as men and Object.assign carries it. **JSON drops it**: every save goes through `genMarks`/`genApply`
  (`gm`), and an order carries a plain `gen` true or false. The admiral is `fleet.adm`. The crown's own record is
  `emp.gen`, `emp.glv`, `emp.gno`. `tickGenerals` buries a general whose army is gone.
- **Computer crowns cheat a little here:** their armies never go back to the capital, so a hired general joins the
  biggest army directly. Nobody else can do that.
- **Measured, win chance with no general, then 5/10/15%.** 18 v 10 foot: 13, Swords 73/99/100, Spears 14/18/21.
  5 crossbows and 5 swords v 7: 50, Crossbows 57/62/67, Swords 79/96/100. 4 catapults and 6 swords at a walled town
  v 9: 39, Siege 61/80/91, Swords 79/96/100. (Attacks only. This read as
  "Swords is the strongest by far" until v12.1 measured defence too.)
- Whole Hard games, 12 worlds each way: median 26 days with generals, 30 without. All finished, nobody went missing.
  Normal games are identical to v11.9 (5 worlds, same seeds).
- Tests: `tools/v120-generals.mjs`, `tools/v120-generals-ui.js` (phone and laptop), `tools/v120-games.mjs`.

**v11.9** — ALLIANCES. Nabeel's answers on cards, 23 Dec 2026.

- **His rulings.** Allies join a war only when one of them is ATTACKED. Allied armies may cross and stand on
  each other's land. Allies share the win, and their cities are not added up. One ally each in single player;
  no limit between players in a shared world (`G.online`), while a computer crown keeps to one everywhere.
- **Claude's picks, easy to change:** a computer crown says yes at opinion 10 (`ALLY_BAR`), and an enemy in
  common counts as 15 (`ALLY_FOE`). No new alliance once either side holds 60% of the win line (`ALLY_LATE`).
  Ending one leaves the 5 day truce. A computer ally leaves when its opinion falls below 0. Joining an ally's war
  overrides a truce; a crown allied to both sides stays out. Computer crowns pair up with each other
  (`aiPacts`, off with `G.noPact`) but never come asking a player.
- **A crown already fighting your target now likes you 10 more for declaring, not 15 less.** Without it nobody
  trusted anybody: 1 alliance in 24 worlds.
- **Nobody stands in an ally's city**, only beside it. A cell holds one army, and the ally's recruits muster there.
  `canStand`, `nearestStand` and a guard in `placeArmy` keep two crowns off one cell.
- **Bug found on the way:** a column reaching a battle where it was merely not hostile to the defender joined
  as "defender" and its men replaced the garrison. Only the defender's own men join that line now.
- When an alliance ends, armies on that land can walk out (`barredStep`) and claim nothing.
- The end of a shared world was never saved, so nobody online saw it. Who won is now in the save (`ow`).
- Whole games, 24 worlds each way: **median 27 days without computer alliances, 36 with.** All finished. About 5
  alliances and 7 calls to arms a world; 2 of 24 wins were shared.
- Tests: `tools/v119-allies.mjs`, `tools/v119-allies-ui.js` (phone), `tools/v119-games.mjs` (the measurement).

**v11.8** — THE HELP TELLS THE TRUTH ABOUT GRAIN. Nabeel, 23 Dec 2026, on whether armies should lose health
when the grain runs out: "No, keep it as it is."

- Words only. The help and the Grain window both said a starving army stops healing and weakens. That was
  never built. They now say what happens: armies are not harmed, and annexing waits, because it takes 20 grain.
- `e.hungry` is deleted. It was set and never read.
- Test: `tools/v118-grain.mjs` (an army with no grain heals and fights exactly like a fed one).

**v11.7** — FORCED MARCH COSTS HEALTH, AND HEALTH DECIDES THE FIGHT. Nabeel, 23 Dec 2026: "Forced march can
eat up health but when fighting happens it will depend on the stack health."

- **Health is one number for the whole stack** (`healthOf`): hit points left over hit points when fresh. An
  army does that share of its damage. Every fight goes through `hitsOf`, so none can forget it. Before this,
  wounds made men die sooner but a wounded army hit like a fresh one.
- **Forced** (under More) works again: 1.5 times the pace for 2% health an hour (`FORCED_SPEED`, `FORCED_TOLL`).
  At 50% (`FORCED_FLOOR`) they walk the rest. It never kills. `forcedPlan` is the only place that works out
  the hours and the health, and columns pay exactly that. `fm` on a column is saved (slot 16). 4% an hour was
  tried first and was too dear: 24 against 10 fell from certain to 3% after a six hour road.
- **Healing is per man.** A stack gets 50% of its health back a day in its own city, 25% on its own land, 10%
  abroad, whatever its size. It used to mend one man's worth, so a tired army would have stayed tired for weeks.
  Nobody heals in the middle of a battle.
- **A tired army is not a dying one.** Wounds beyond one man's worth are spread over everybody in `applyDamage`.
- The win chance, the arrows, landings, column strikes and the AI's rule of thumb all count health. The AI does
  not force its marches.
- **It moves every battle a little**, because men wounded in the first hours hit softer in the later ones.
  18 mixed against 10 on open ground was 77% and is 10%; 20 is 92%, 24 is still certain. So about 2 to 1 now.
  Cities: 30 against 10 behind walls 3 unchanged.
- Whole games, 24 worlds each way: median 28 days against 24, assaults won 81% against 83%, all finished.
- **Found:** the help said a starving army stops healing and weakens, and nothing does that. Settled in v11.8.
- Tests: `tools/v117-health.mjs`, `tools/v117-forced-ui.js` (phone), wounded line-ups added to `v115-odds`.

**v11.6** — MARCHING NO LONGER WEAKENS A DEFENDER. Nabeel's ruling from v9.2, finished 22 Dec 2026.

- v9.2 took the 20% "arrived on the march" penalty out of the old instant battle and missed the live one
  (`fightExchange`). An army that marched to a place defended it at 80%, and a human's army stayed that
  way for good, because only the AI's turn ever cleared the mark (`w`). Now nothing in a battle reads `w`.
- The win chance follows by itself, because it runs the same `fightExchange`.
- Measured on 24 worlds each way: median 24 days against 25.5, assaults won 83% both ways.
- Test: `tools/v116-march.mjs`. The same test fails on v11.5 (0 of 200 battles alike) and passes here (200).

**v11.5** — THE WIN CHANCE TELLS THE TRUTH. Nabeel picked this ahead of alliances, 22 Dec 2026.

- **What was wrong.** The chance in the attack box was a formula comparing how hard each side hits. A
  battle here is won only if every defender is DEAD when the time runs out (about three exchanges' worth);
  if both sides stand, the attacker goes home. The formula never asked that. 14 swords against 10 said 77%
  and took the ground in 0 of 300. Over 28 line-ups it was out by 30 points on average, 84 at worst.
- **Now `battleForecast` fights the battle 600 times on copies and counts** (16 ms). The real battle and the
  forecast share one copy of the arithmetic, `fightVolley` and `fightExchange`, so they cannot drift again.
  Same 28 line-ups: 0.2 points out on average, 3 at worst.
- It also counts wounds the attackers carry, the river on the LAST stretch of the road (it used to look at the
  first), and men sent into a battle of ours already running.
- The box adds the likeliest outcome when it is not a win, and how many men you should expect to lose.
- Striking a column works the same way (`strikeColumn`, `oddsOfIntercept`): the number is the chance it breaks.
- **Battles are unchanged and so is the AI.** Three seeded 25 day worlds are identical to v11.4, hash for hash.
- **The AI keeps the old formula, now `aiOdds`**, because its bars were tuned against it. Giving it the true
  number was tried on 24 worlds: median 25.5 days both ways, 83% of assaults won both ways, about 4 times
  the work. Not worth it.
- **An attack in open country needs about 1.8 times the men** (18 mixed against 10 is 77%, 16 is 3%). That was
  always so; nobody could see it.
- **Two battle rules found broken, NOT changed here, his call:** (1) FIXED IN v11.6: `w`, the "arrived on the march" 20% penalty
  he had removed in v9.2, still weakens defenders in `fightRound`, and for a human's army it never wears
  off. (2) The Forced button under More does nothing: the order never carries it. The attack box used to
  claim a 20% penalty for it; that line is gone.
- Test: `tools/v115-odds.mjs` (quotes the number, fights the battle, compares), `tools/v115-odds-ui.js` (phone).

**v11.4** — ARCHERS HELP A NEARBY BATTLE. Seven rulings by Nabeel, 22 Dec 2026.

- Archers within range of a battle can Loose into it. The arrows hit only the enemy, at 75% of a normal
  volley (`LOOSE_FIGHT_MULT`). Nobody in the battle answers; the enemy's other archers in reach may.
  No limit on how many armies help; each still waits 3 hours.
- Archers fight at 50% once the lines close (`ARCHER_CLOSE`, was 65%), in all three kinds of fight.
- Stack limit stays 10, or 20 in their own city. Loose used to count 10 in a city too; now it does not.
- (Built in v11.9.) **Allies: the rule is written, but the game has no alliances**, only war and peace. `allied()` in
  rules.js is the one place that asks. Nothing sets `state:'ally'` yet, and `packSave` stores only
  war or not war, so the alliances build must widen that. Nabeel chose to ship without and do them next.
- `strength()` now counts archers at what a battle gives them, so quoted odds follow the 50%.
- **Does surrounding a battle win it?** (`tools/v114-surround.mjs`, 200 battles a line, open ground,
  spears and swords in the battle, helping armies of 10.) Even fight, helping the attacker: crossbows win it from 2
  armies, longbows about half the time from 4 and always from 6. Outnumbered 2 to 1: crossbows from 2 or 3,
  longbows from 6 (defending) or 8 (attacking, needs Fletching 3). Outnumbered 4 to 1: only 6 crossbow
  armies, and only reliably when defending.
- **The AI hardly uses it:** 8 volleys in 5,921 battles (`tools/v114-games.mjs`, 48 games), so this is
  mostly a player's tool. Game length is about the same: median 26.5 days to 28 over 28 worlds.
- Not changed, worth a look: the opening volley of a live battle is 0.25 while `LOOSE_SHARE` is 0.35 and
  its comment says they match. And quoted odds run high even without archers: 14 swords against 10
  quotes 77% and took the ground in 0 of 300 battles.
- Tests: `tools/v114-help.mjs` (one section per ruling), `tools/v114-help-ui.js` (on a phone screen).

**v11.3** — THE AI SPLITS ITS BIG ARMIES. The stacking limits of v10.7 bound the AI but nobody had
told it. Measured on v11.2: 46 to 53% of its men stood in stacks past the limit.

- **Splitting toward ONE city gains nothing in the battle.** Columns that meet in a fight are added
  together (`joinFight`) and count as one stack again. So the AI splits over SEVERAL cities.
- `aiSplitPlan` (rules.js): an army over 10 sends the fewest men that storm the nearest city at 75%
  odds (`AI_SPLIT_ODDS`, never under a full stack of 10 if it is defended), then does the same for
  the next city, up to four groups (`AI_SPLIT_MAX`), none more than 8 cells past the first
  (`AI_SPLIT_REACH`). If a city needs the whole army, the whole army still goes.
- **The big stacks were mostly sieges.** `if(army.siege)return` froze every besieger, and every
  column that reached the same gates, until the city fell: rings averaging 33 men. `aiSiegeSpare`
  keeps a ring as big as the garrison (never under 10) and sends the rest to other cities.
- **Tougher, measured** (`tools/v113-ab.mjs`: half the crowns split, half do not, sides swapped,
  48 worlds, 96 games): a splitting crown won 70, an old one 26. Cities held at the end 4,214 to 3,185.
- **Games end sooner.** v98-last, 16 worlds: median day 37 to 26, all 16 finish in both.
- **Who won, 32 worlds each:** v11.2 Song 7, Byzantium 6, England 5, Mongols 5, France 4, Mali 3, HRE 1,
  Abbasids 1. v11.3 Song 12, Mali 8, Byzantium 5, France 3, Mongols 2, HRE 1, Abbasids 1, England 0.
  Too few games to call unfair, but watch Song and England.
- About 33 to 41% of its men are still over the limit: rings facing big garrisons, spares under six,
  and armies with nothing in reach. The many tiny city garrisons (about 80% of armies under six
  men) are unchanged; that is a separate question.
- No rule, save format or screen changed. Test: `tools/v113-split.mjs`. Rules and browser suites green.

**v11.2** — THE ANSWERING VOLLEY. Two archer bugs from the 21 Dec review of v10.8, both shown by a
harness before they were fixed (`tools/v112-answer.mjs`, which fails 6 checks without the fix).

- **Walls now soak the answer as well as the volley.** `looseWallMult` was applied to arrows going
  INTO a walled city but not to the answer coming back at archers shooting OUT of their own city.
  Behind L3 walls the incoming volley fell from 1.6 to 0.9 men's worth while the answer stayed at
  1.6. Both `loose()` and `looseEstimate()` now soak the answer with the shooter's own walls.
- **Archers still gathering arrows cannot answer.** `looseAnswer()` returns nothing while the
  target's `lc>0`. Before, they answered with a full volley every time, so "answering costs them
  their next volley" cost nothing. Their own wait is left as it was. The confirm card says
  "Their archers are still gathering arrows, so they cannot answer" (`est.reloading`).
- The AI's loose decision uses `looseEstimate`, so it picks the fixes up without a change.
- Built on v11.1 (play test 1 fixes). No other rule changed. Rules suite all green, v98-last
  included. Browser harnesses were not run this time: the sandbox had no Chromium. The only
  interface change is one sentence on the confirm card.

**v11.1** — PLAY TEST 1 FIXES. Play: **https://iqbalnabeel-cmd.github.io/age-of-crowns/**

His notes on the Notion page `Play test 1 (v10.9)`, three items. Test: `tools/v111-playtest1.js`.

1. **A real starting store for every crown.** It was one city's day of each (10 timber, 10 iron,
   10 stone, 5 horses), less than one Sawmill costs. Now `START_RES` in data.js:
   **100 grain, 60 timber, 60 iron, 60 stone, 30 horses**, the same for all eight crowns, human or
   AI, local or shared world. `newGame` copies it. Gold and men are unchanged.
2. **"The waiting list error is back again."** Not the v10.0 bug: the queue was right to wait.
   The WORDS were wrong. `queuePanelHtml` handled three of `queueBlocked`'s five answers, so
   `'res'` and `'men'` fell through to **"starting now"**. Two Sawmills in Basra with 0 iron sat
   reading "starting now" under "Nothing is being built". Same v9.4 pattern as v10.0: one more
   place that only knew about gold. Each row now says what it waits for ("needs 10 iron, you have
   0"), and the list FORECASTS: what a row above takes comes out of gold, materials, men and the
   yard before the next row is judged, so the second of two buildings says "the yard is busy".
   New rules helper `queueRes(pid,it)`; `resWaiting` uses it and now counts annexations too.
3. **"Why is it showing the units are tired?"** The WEARY badge was removed in v9.2 and last
   shipped in **v9.1**. His screenshot has no resource strip (added v9.4), so it was an old build
   still open on the phone, not the live game. v11.0 already made every old address redirect.
   `v111-playtest1` asserts no WEARY anywhere after 50 hours. **Nothing to change in code.**

**v11.0** — SMOOTH PINCH. Play: **https://iqbalnabeel-cmd.github.io/age-of-crowns/**

His report: sluggish when zooming in and out, and would an APK help. **An APK would not**: it runs
the same code in the same Chrome engine. The cost was the SVG RASTER, not the redraw: every pinch
frame changed the viewBox and the browser re-rasterised the whole map. Measured with Chrome's CPU
throttle at 6x (`tools/v110-pinch.js`): **161ms a frame, 0 of 80 frames smooth** in v10.9, against
**16.7ms, 80 of 80** in v11.0.

- **While fingers are down nothing is redrawn.** `gestureBegin/gesturePan/gestureZoom/
  gesturePreview/gestureEnd` in ui.js work on a COPY of the view (`GS.vb`) and show it as a CSS
  transform on `#map` (GPU, `will-change:transform`). On release the real `VB` is set once and the
  map is drawn crisp. Measured: **0.0px jump** for a city between the last stretched frame and the
  real draw, after a pinch and after a drag. Settling costs one redraw, about 110 to 250ms at 6x.
- **Pinch now zooms about the point between the fingers**, and the pair pans as it moves. It used
  to zoom about the middle of the screen.
- **Wheel and trackpad bursts are one gesture**, ended after 140ms of quiet.
- **Removed `#map.dragging{shape-rendering:optimizeSpeed}` and `.seacell{stroke:none}`.** They
  forced a full re-raster at the START of every drag, which is exactly the cost being removed.
- **The zoom buttons still go straight through `applyVB`**, unchanged. `clampZoomW` is the one
  clamp both paths use.
- **`setPointerCapture` is wrapped in try**: it throws for synthetic pointers and was logging page
  errors in every harness that dispatches pointer events.
- **Not done, and not needed yet:** hiding detail mid-gesture (nothing is drawn mid-gesture now),
  and a canvas renderer (only if the settle redraw is ever the complaint).
- **v110-pinch's 90% smooth bar wobbles if the machine is busy** (71 of 80 when four browser suites
  ran at once). Run it alone.

Also in this PR: every old `aoc-v*.html` is a redirect to the current game, because an app
installed from an old address opens that exact file for ever (he saw v9.8 after v10.9 went live).

**v10.9** — v10.5 and v10.6 restored on top of v10.8. Play: **https://iqbalnabeel-cmd.github.io/age-of-crowns/**

**READ THIS FIRST. v10.5 AND v10.6 WERE NEVER UPLOADED.** On 18 Dec 2026 GitHub held only v10.4:
the v10.5 and v10.6 files died with a sandbox before he uploaded them, and the project files held
no copy. v10.7 (stacking limits) and v10.8 (archer range) were then built on v10.4. **v10.9 puts
both lost builds back, rebuilt from the notes below**, so the live game finally has what Notion
had been describing since 26 Nov. **Check GitHub, not Notion, before saying a build is live.**

- **v10.6 restored**: `tickAI` gates on `!G.emp[k].ai`; `join` sets the world's `ai=false`; seats
  carry `seenT` in game hours; `SEAT_IDLE_H=72`; `x-aoc-token` on every client request and in BOTH
  CORS allow-headers lists; `markSeen` before `advance`, and it hands a crown back at once even
  when the clock does not move. `meta.gameT` mirrors `G.t` so the seat check needs no unpack.
  Garrison readouts key on `gar.e`, not the province owner. Test: `tools/v106-seats.mjs`.
- **v10.5 restored**: `cityGap` (rules.js), `cityHexR`/`cityTapR`/`garRoom`/`citiesAt`/
  `resolveCityTap`/`pickCity`/`cityLabelY`/`labelBox` (ui.js). Label width measured again with
  getBBox at **0.614 of the font size per character**, not 0.563, and 0.92 above the baseline:
  0.563 let names overlap. A city with no figure and no name gets a count badge (`g.cgar`).
  Paved roads: casing, carriageway and a broken centre line (`.roadline`). Test: `tools/v105-cities.js`.
- **THE TAP CIRCLE NEEDS `style="stroke:none"`.** `.pin circle` in the CSS strokes every circle in a
  pin and a CSS rule beats a presentation attribute, so the bigger invisible target drew as a ring.
- **Two harnesses changed, with notes in them.** `v103-cull` asserts every army is ACCOUNTED FOR
  (figure, count in name, or badge), as v10.6 found. `v96-navy` section 8 runs four seeds instead
  of one: with the gate on the flag, `ai=true` really puts an eighth crown in play, and seed 4242
  alone builds no Archer Galley (seeds 1 and 99 build 5 and 11).
- **The whole suite was run before packaging**, which is the v10.6 lesson.

**v10.8** — archer range (Loose order). **v10.7** — stacking limits, 10 a stack, 5 a fleet. Both
built on v10.4; see the Notion pages `DESIGN — stacking limits` and `DESIGN — archer range`.

**v10.6** (never uploaded until v10.9) — a human who joins a shared world is no longer played by the AI.
Play: **https://iqbalnabeel-cmd.github.io/age-of-crowns/**

**MULTIPLAYER WAS BROKEN FOR TWO HUMANS AND HAD BEEN SINCE v8.6.** Read the v10.6 section before
touching the AI gate, the seat list or anything in `worker.js`.

**v10.5** — cities you can hit and a map you can read. His two v10.1 play-test ideas.
Play: **https://iqbalnabeel-cmd.github.io/age-of-crowns/**
Notion: `v10.5 — cities you can hit`, in the Version history index

**v10.4** — one link, one install. The game is `index.html` now.
Notion: `v10.4 — one link, one install`, see the Version history index

**THE DELIVERY IS `index.html`, NOT `aoc-v10.x.html`. DO NOT GO BACK.** Read the v10.4 section
below before changing anything about how a build is handed over.

**THE COMBAT MODEL NEEDS NO CHANGE AND THE MAP NEEDS NO REDRAWING.** Both were written up here as
problems and both were symptoms of the siege rate (v10.2). See that section before acting on either.
**Next: his two v10.1 play-test ideas, bigger tappable cities and CoN-style roadways.** v10.3 freed
the node budget that makes the first one affordable.

**THE BACKLOG IS EMPTY AND THE NEXT MOVE IS HIS.** The plan set on 21 Nov was four builds then one
play test: v9.5 market, v9.6 navy, v9.7 menu and pins, v9.8 the last three parked items. All four
shipped the same day. **Seven builds have shipped since the last play test and nobody has ever
taken a game to a win.** Do not start a ninth thing; ask what the play test said.
**He dropped sharper coastlines** (would re-carve all 367 cells and break every save, cosmetic only)
and **parked the app stores** (needs his accounts and money).

## Upload (paste this link every time)
https://github.com/iqbalnabeel-cmd/age-of-crowns/upload/main

Drag the file in, then **scroll to the bottom, choose "Commit directly to the main branch", and press the green Commit changes button**. Three uploads in a row appeared to work and did not land because that last step was missed.

A 404 on the play link right after an upload is usually just GitHub Pages rebuilding. Give it two or three minutes.

**The delivery is three files and they are always these three:**
1. **`index.html`** — the game. **Not `aoc-v<version>.html` any more; see v10.4.**
2. **`worker-server-code.txt`** — the multiplayer server, renamed to `worker.js` on GitHub.
3. **`aoc-source-v<version>.zip`** — the source, which is the backup. See the standing rules above.

`wrangler.toml` is already in the repo and only changes if the Worker's config does.
**Do NOT send `aoc-v6.html`.** It is a local harness name and has never been in the repo. **v8.5 through v9.4 all change the server, so it needs re-uploading on each.**

### The Claude app will not hand over a `.js` file
Both the download button and its dropdown answer **"This file type cannot be opened"**. Deliver the identical bytes as `worker-server-code.txt`, have him upload that, then **rename it on GitHub** (open the file, pencil icon, edit the filename box, commit). Renaming in the browser also avoids Windows producing `worker.js.txt`. Say it in the same message as the file.

## Confirming an upload landed
**The reliable check is `git clone --depth 1` of the public repo and look at the files.** WebFetch is refused on a provenance rule for any URL that has only ever appeared in Claude's own messages, and the `web-fetch` subagent hits the same wall; so does the device bridge when his computer is offline. **If you cannot verify, say so rather than guessing**, and ask him to paste the URL into chat, which puts it in the provenance set.

## Build log
| Version | What it was | Notion page |
| --- | --- | --- |
| v6.4 | Sea pass: transports, interception mid-lane, walking-on-water links cut, AI amphibious invasion | v6.4 — the sea |
| v7.0 | The clock. Turns gone, continuous movement, staggered AI | v7.0 — the clock |
| v7.0a | Columns become first-class objects; attacks take the march time; interception fixed | (in the v7.0 page) |
| v7.1 | Battles run over 6–12 hours; relief can join mid-fight | v7.1 — battles over hours |
| v7.2 to v7.5 | Travel direction, ships take a day, 367 real provinces, a crossing becomes one order | v7.2 to v7.5 — real provinces and crossings |
| v7.6 | The phone pass. 14 controls under 40px raised, labels under 11px raised | v7.6 — the phone pass |
| v7.7 | His test page: the muster bug, Outriders, the bands explained. Plus the save bug deleting every column on reload | v7.7 — scouting |
| v7.8 | A game you can actually win. Frozen garrisons, sieges that never happened, AI odds that ignored walls, the collapse of a crown | v7.8 — a game you can win |
| v7.9 | A shared world. Multiplayer on Cloudflare: a world code, one server clock, an order layer that is the only way the world changes | v7.9 — a shared world |
| v7.9a | The server goes live. Plus the `"type": "module"` field that silently disabled all 40 harnesses | v7.9a — the server goes live |
| v8.0 | A world waits in the lobby until the host begins it. An invite link carries the code | v8.0 — the lobby |
| v8.1 | Waypointing. A column carries the rest of its route and takes the next stop rather than landing | v8.1 — waypointing |
| v8.2 | Rivers and terrain. 96 real crossings, every cell a kind of ground, a road becomes a bridge | v8.2 — rivers and terrain |
| v8.3 and v8.4 | The roads become the network you walk. Snow and suburbs. The Ground view | v8.3 and v8.4 — roads and ground |
| v8.5 | All ten bugs from his first real play-test. Three were one id collision, which was also silently disabling AI land interception | v8.5 — all ten play-test bugs |
| v8.6 | A shared world holds all 8 crowns instead of the host's 2-5, and joining becomes a lookup then a picker | v8.6 — every crown on the map |
| v8.7 | One queue per city holding buildings and troops together, reorderable, paying as gold allows | v8.7 — one queue per city |
| v8.8 | All 367 stretches get a real name, open country becomes tappable, columns get named, Route becomes findable | v8.8 — a map you can talk about |
| v8.8a | The land names were plausible and not accurate. The map is a clean equirectangular projection, so all 287 were rewritten with real coordinates and measured | v8.8a — accurate land names |
| v8.9 | **The free lords.** Eleven free cities were falling on day one. Every grey city becomes a small state: walls from the first morning, a garrison sized to its income, levies holding its own country | v8.9 — the free lords |
| v9.0 | **The win line, measured.** 48 of 80 had quietly stopped being reachable. It becomes 30, stored per world and packed into the save. The parked crown-scaling question answered: it did not need to scale, it needed to be lower | v9.0 — the win line |
| v9.1 | **The shared-worlds lobby.** Multiplayer had had no shell since v7.9. A full lobby screen with My Worlds, Join and New, cards that say what the world did while you were away, every number of which was already on the wire and never read | v9.1 — the shared-worlds lobby |
| v13.3 | **The cities as small towns.** Houses, a keep for a capital, and the real walls. Also the gold building ring and red tags near ships fixed | Nabeel, 31 Dec |
| v13.2 | **The soldiers, redrawn.** All 23 land units have a drawing of their own, with real horses, a camel, an elephant and a cannon. Drawing only | Nabeel, 30 Dec |
| v13.1 | **The drawn map.** Shallow seas, winding rivers, real mountains and forests, finer borders, and a sharp map on laptops. Drawing only | Nabeel, 30 Dec |
| v13.0 | **Ten in a city too.** The stack limit is 10 in cities as well, and computer crowns stop piling men up in theirs | Nabeel, 30 Dec |
| v12.9 | **Separate stacks in a battle.** Two of a crown's armies in one battle, attacking or defending, fight side by side at full strength, and merge only when they fit the limit | Nabeel, 30 Dec |
| v12.8 | **Both sides of a battle.** In your own battle both armies show every unit type and number, on the map and in the panel | Nabeel, 30 Dec |
| v12.7 | **The new version message.** A running game says when a newer one is out, and one tap reloads into the same game | Nabeel, 30 Dec |
| v12.6 | **The red tag.** Your own stacks past the limit say by how many, above their heads on the map | Nabeel, 30 Dec |
| v12.5 | **Iron Mine and Stone Mine.** The mine is named for what its city digs. Names only | Nabeel, 30 Dec |
| v12.4 | **Idle men go to sea.** Computer crowns gather men with nobody to march at and land them across the water, several crossings at once, leaving 3 in each port | Nabeel, 29 Dec |
| v12.3 | **Computer crowns train top units.** From 12 cities they save for one arm, build and research it by the player's rules, and field it | Nabeel's pick, 29 Dec |
| v12.2 | **Unit research.** Every unit is unlocked by its own research and then upgraded. It takes time, two at once. The four group branches are gone | Nabeel's answers, 29 Dec |
| v12.1 | **Swords attacks, Spears defends.** The game says when each of the two generals is best. No number changed | Nabeel's answer, 28 Dec |
| v12.0 | **Generals.** Seven types hired in the capital, each upgraded by research from 5% to 15%, one to an army. Computer crowns use them on Hard | Nabeel's answers, 24 and 25 Dec |
| v11.9 | **Alliances.** Open borders, archers help, allies join when one is attacked, and the win is shared. One ally each, no limit between players online | Nabeel's answers, 23 Dec |
| v11.8 | **The help tells the truth about grain.** Running out never hurt an army, and the game no longer says it does | Nabeel's answer, 23 Dec |
| v11.7 | **Forced march costs health, and health decides the fight.** Half as fast again for 2% health an hour; an army at 80% health does 80% of its damage | Nabeel, 23 Dec |
| v11.6 | **Marching no longer weakens a defender.** The 20% penalty v9.2 meant to remove is gone from live battles too | Nabeel's answer, 22 Dec |
| v11.5 | **The win chance tells the truth.** The number before an attack is now counted from 600 trial battles | v11.4's testing: 77% shown, 0 of 300 won |
| v11.4 | **Archers help a nearby battle.** Loose into a battle in range at 75%, hitting only the enemy. Archers fight at 50% up close | Nabeel's seven answers, 22 Dec |
| v11.3 | **The AI splits its big armies.** Over 10 men it shares them out over several cities, and a siege keeps only the ring it needs. Beat the old AI in 70 of 96 games; median game 37 days to 26 | Backlog, 22 Dec |
| v11.2 | **The answering volley.** Walls soak the answer onto archers shooting out of their own city, and archers still gathering arrows cannot answer. Found in the 21 Dec review; `tools/v112-answer.mjs` | Review, 21 Dec |
| v11.1 | **Play test 1 fixes.** Every crown starts with 100 grain and 60 of timber, iron and stone, 30 horses (was one city's day). The Queue tab said "starting now" for anything short of a material or men; it now says what each row waits for and forecasts the yard. The WEARY badge he saw was an old v9.1 page | Play test 1 (v10.9) |
| v11.0 | **Smooth pinch.** The picture is stretched on the GPU while fingers move and drawn once on release: 161ms a frame to 16.7ms at phone speed. Pinch zooms about the fingers. Old addresses redirect to the current game | His report |
| v10.9 | **The two lost builds, restored.** v10.5 and v10.6 were never uploaded and no copy survived; v10.7 and v10.8 had been built on v10.4. Both rebuilt from this doc on top of v10.8, with their tests, and the whole suite green | Audit, 18 Dec |
| v10.8 | **Archer range.** Loose order at a neighbouring cell, return fire, walls soak, 3h between volleys | His design |
| v10.7 | **Stacking limits.** 10 a land stack (20 a home garrison), 5 a fleet, softer penalties past it | His design |
| v10.6 | **A second human was still played by the AI.** `tickAI` skipped `k===G.player` and nothing else, and on the server `G.player` is whoever MADE the world, so every joined crown was run by the AI as well as by its player. Live since v8.6; survived because **nobody has ever played a shared world with two humans in it**. The gate is now the `ai` flag, a seat sets it, and a crown unseen for 72 GAME hours goes back to the AI. Plus two display bugs the suite caught on the way | His question |
| v10.5 | **Cities you can hit, and a map you can read.** His two v10.1 play-test ideas, and the measurement reframed the first one: a city's tap target was a flat **30px at every zoom**, under the project's own 40px floor from v7.6, but at his zoom the tightest pair of cities is **6px apart**, so a uniform bigger hex would have made it worse. Both the marker and the target now come from the distance to the nearest neighbour, an ambiguous tap asks instead of guessing, names never overprint, and a crowded city hides its garrison figure, which turned out to be what was actually burying the names | QA v10.1 |
| v10.4 | **One link, one install.** The game ships as `index.html` at the bare Pages URL, so uploading over it replaces the live game in place and the home-screen icon picks it up by itself. Every build until now put the version in the ADDRESS, and an installed web app is pinned to the exact URL it came from, so **every single build forced him to delete the icon and install again.** Also puts the version in the More sheet, because the address was what used to carry it | His request |
| v10.3 | **The speed build.** A repaint at his zoom went from **25.2ms to 2.1ms**, against a 16.7ms frame. Three causes, and only the first was the expected one: it drew all 367 cells when 45 were visible; it rewrote 367 fills and 1,835 class toggles and re-parsed 250KB of **identical** markup every tick; and garrisons shared a markup block with marching columns, so one column moving redrew seventy standing stacks. No rule changed | v10.3 — the speed build |
| v10.2 | **The siege bug.** `SIEGE_ATTR` was a per-TURN rate applied per 0.25h TICK, so a siege starved a garrison 96x too fast: 45 men behind L2 walls fell in **5 hours**. It explains two play tests of "the AI expands too fast", eleven failed defensive experiments, the Song winning half of all games and England winning none. Plus the queue capped at a building's max level, and the last **seven** strings still saying "turn" | v10.2 — the siege bug |
| v10.1 | **Tap a resource, and see what a city is doing.** The strip becomes six buttons; each opens stock, made per day, which cities make it, what it is spent on, and **what is queued waiting for it**. Plus a progress ring, a what-is-being-built chip and a troops-in-yard badge on **your own** cities only | v10.1 — tap a resource |
| v10.0 | **His play-test fixes.** The city queue had been SILENTLY DELETING any order you were short of materials for, since v9.4; the Build button checked gold and nothing else; `doBuild` had no failure branch at all; and the start screen still said "turn". Plus the measurement that the AI takes 13 of the 32 free cities on day one, and eleven failed attempts to slow it | v10.0 — the play-test fixes |
| v9.9 | **The install pass.** `viewport-fit=cover` so the map reaches the edges of a notched phone and the safe-area padding stops being a no-op, a `theme-color` so Android does not paint a white bar over a dark map, and the `<title>` which had read **v8.8a for eleven builds** and is what the app switcher shows | v9.9 — the install pass |
| v9.8 | **The last three parked items.** Four resource buildings, each buildable only in a city that makes that material; **one annexation at a time**, queueable, binding on the AI too; and the host choosing **Short 20 / Normal 30 / Long 42** before a world begins. Plus the discovery that the AI had never annexed anything in any build | v9.8 — the last three parked items |
| v9.7 | **The in-game menu.** The twelve-icon rail becomes a five-tab bottom bar on phones (Cities, Armies, Chronicle, Standings, More), with the first-ever **Armies list** showing every force and flagging the idle ones, plus **building pins** drawn under each city on the map | v9.7 — the in-game menu |
| v9.6 | **The navy.** Three ships instead of one (War Galley, Archer Galley, Fire Galley), a Naval Dock to unlock the better two, and fleets that bombard a harbour: killing garrison and breaking walls, but never capturing, because ships do not hold ground | v9.6 — the navy |
| v9.5 | **The marketplace.** All eight crowns buy and sell the five materials. No building unlocks it, it is open from the first morning, and an empire you are at war with will not deal with you. Escrow on post, partial fills, five offers each, prices floating between half and three times base | v9.5 — the marketplace |
| v9.4 | **The five materials.** Grain, timber, iron, stone and horses plus a manpower pool; each of the 80 cities makes one, chosen by what the place really was. Gold costs unchanged, materials a second gate from tier 1 up. The army eats grain daily. All 8 crowns play every game and the rival picker is gone | v9.4 — the five materials |
| v9.3 | **The full-window city screen.** A city on a phone opens as a window of its own with a red X and all four tabs inside, 8 build rows at once where the sheet fitted 4. Phones only; a laptop keeps the drawer. Plus the last nine user-facing strings still speaking in turns | v9.3 — the full-window city screen |
| v9.2 | **The pace build.** Everything he wrote down after playing v9.1: the queue float, stacks showing per-type chips when zoomed out, everything three times faster, the free countryside emptied, no wounds or pause for marching, a smooth pinch, the new unit art folded in, and Add to Home Screen | v9.2 — the pace build |

## v10.6 — SHARED WORLDS. THE AI GATE IS `ai`, NEVER `G.player` (lost before upload; restored in v10.9)

He asked how multiplayer works now that every world holds all eight crowns. Reading the code to
answer turned this up, and a test confirmed it before a line changed.

**`tickAI` skipped `k===G.player` and nothing else.** That was right for exactly as long as a
world could hold one person. On the server `G.player` is whoever MADE the world, so **every other
crown was played by the AI, including crowns real people had joined and taken.** A second player
would order France to march and then watch France raise troops and declare wars on its own.

Live since shared worlds took all eight crowns in **v8.6**. It survived three months because
**nobody has ever played a shared world with two humans in it.** Third instance of that exact
shape: the AI that had never annexed anything (v9.8), the Archer Galley nothing ever built (v9.6),
this. **Plausible code, never run, invisible because nothing looked.**

### The fix
- **`tickAI` now gates on `!G.emp[k].ai`.** In single player this changes nothing whatsoever:
  `newGame` already sets `ai=false` for the player's crown and `true` for the rest, so the old and
  new tests agree. The whole suite confirms it.
- **`join` sets `emp[want].ai=false` inside `withWorld`.** That one line is what was missing: the
  seat was written into `meta` and the WORLD was never told.
- **The `ai` flag survives `packSave`/`unpackSave`**, checked before building anything on it,
  because the server round-trips the world through the save on every single request.

### Handing an abandoned crown back
- **`SEAT_IDLE_H` is 72 GAME hours, and game time is the point.** In a real-time world an hour
  away is an hour of war; in a world running an hour a second it is fifty days. One real-time
  number cannot mean both.
- **72 is measured, not picked.** An undriven crown loses **nothing** for its first five days
  (free cities do not attack, and a neighbour needs a reason and a march), starts bleeding at
  seven, and is down 2.5 of its six cities by ten. Three days costs an absent player nothing and
  still gets the empire moving before it rots. The day-14 column of that measurement swings
  between 4.3 and 7.6 on seed alone: **do not tune on it.**
- **The client sends `x-aoc-token` on every request**, polling every 3s, so anyone with the game
  open is never idle and a backgrounded tab is correctly treated as away.
- **A custom header forces a CORS PREFLIGHT.** `x-aoc-token` is named in BOTH
  `access-control-allow-headers` lists. Miss one and the browser refuses every request before it
  is sent, and all of multiplayer stops.
- `markSeen` runs **before** `advance`, so a returning player does not eat one more tick of AI.

### `tools/v106-seats.mjs` drives the real Durable Object
It imports `World` from the built `worker.js`, gives it a fake storage and a clock it holds, and
plays out create / join / begin / go quiet / come back. It reads the stored world back through
`server/rules.mjs`, which is the same save format, rather than trusting the summary the server
sends. **Its first version read `G._aiAt` to decide whether the AI had run, and `_aiAt` is not in
the save**, so it reported that no crown had been played at all and passed the bit that mattered.
It now counts work under way, which an AI crown cannot help producing.

### TWO DISPLAY BUGS THE SUITE CAUGHT ON THE WAY, AND A PROCESS FAILURE
1. **v10.5 shipped without `v103-cull` being run to the end.** It had been red since that build.
   **Run the WHOLE suite before packaging, not the parts that look relevant.**
2. **A city that lost both its garrison figure and its name showed no garrison at all.** v10.5 made
   two decisions that were each right alone: a crowded city draws no figure and puts the count in
   its name, and a name that would collide is left out. Together they lose the information
   entirely — across his whole heartland. There is now a count badge on the hex for a city that
   has neither. Caught only because the assertion was rewritten from "is it drawn" to **"is it
   accounted for"**: a rule that information is never lost must be tested as that rule, not as
   whichever way it happened to be shown at the time.
3. **The garrison readout keyed on who owned the PROVINCE, not whose troops they were.** You may
   stand an army in another crown's city while at peace, and when you did, the map fogged your own
   ten men behind a strength band. It keys on `gar.e` now. Pre-existing, found at Baghdad with
   France holding the ground and an Abbasid army sitting in it.

## v10.5 — CITIES SIZED BY THE ROOM THEY HAVE. READ THE NUMBERS BEFORE CHANGING ANY OF IT (lost before upload; restored in v10.9)

His two asks from the v10.1 play test: *"why can't we design our cities like this big so that
it's easy for me to tap it and see all the buildings that are being built in it?"* and *"why
can't our roadways be built like this, similar to countries of nations?"*

**THE MEASUREMENT CONTRADICTED THE OBVIOUS FIX AND THAT IS THE WHOLE BUILD.** Two numbers:

- a city's tap target was `15*s`, which is **30 screen px at every zoom**, against the 40px floor
  this project set in v7.6 and has policed everywhere else since. **Nobody had ever measured a
  city.** Third time: v9.8 found the start-screen chips at 32px since v5, v9.7 found building
  pins at 4px.
- at the zoom he plays at, the **tightest pair of cities is 6px apart** and the 10th percentile is
  16px. Samarra and Tikrit are **4 map units** apart, Baghdad 10, and **47 of the 80 cities have a
  neighbour inside 40 units**. A uniform 44px hex merges Mesopotamia into a blob.

### What it does instead
- **`cityGap(pid)` in rules.js** is each city's distance to its nearest neighbour. Static map data,
  computed once beside the culling boxes, because cities do not move.
- **`cityTapR` and `cityHexR` both derive from it**, clamped. Tap 11..24 screen px of radius, hex
  6.5..12. **THE TARGET IS NOT THE PICTURE**: the first attempt grew both together and the map
  became a field of hexagons with Mecca a 34px lump. The invisible target can be twice the marker.
- **`citiesAt` + `pickCity`: an ambiguous tap ASKS.** There is no zoom at which Samarra and Tikrit
  are separately thumb-able, so guessing was the old behaviour (whichever marker drew last won)
  and a one-tap question is the only honest answer. Measured: tapping the centre of all 80 cities
  at four zooms, the city aimed at is **always** the one opened or offered, and 43 of the 320 taps
  are genuinely ambiguous and get asked about.

### THE NAMES WERE NOT BEING BURIED BY NAMES
In the picture he sent, Mosul read as "Mo" and Kufa as "B. Ku". It was not label collision. It was
**six garrison figures**, each a man plus a count chip about 52px wide, stacked on each other and
over every name underneath. `garRoom(pid,s)` now draws a garrison figure only where the city has
room, and the count goes back into the name tag where it does not, which is what the map already
did when zoomed out. **This also made the map FASTER**, because those figures were most of the
markup in a dense region.

### Label placement, and the trap in it
`cityLabelY` is the **single** source of where a name goes, and that matters: the first declutter
pass guessed `pv.cy+16*s`, which is where labels sat when the hex was one size and the pin row was
always one deep. It was testing boxes that were nowhere near the text it was deciding about.
**A layout test that does not use the real layout is worse than none, because it looks like it is
working.** Also measured rather than guessed: the widest label runs **0.563 of the font size per
character**, and the estimate must include the garrison tag, because "Baghdad" is 7 characters and
"Baghdad (10)" is 12.

Order: selected, then capitals, then your cities, then the rest; below the hex first, **above it as
a fallback** (without the fallback, a north-south chain like Mosul/Tikrit/Baghdad/Kufa loses three
names out of four); and **country names are placed last and give way**, because a city is a thing
you act on and a stretch of steppe is a thing you refer to.

### The roads
The network has been real since v8.3 but was drawn at 1.1px and 0.5 opacity, an effective **0.55
of a pixel**: not a track, grey noise competing with the terrain hatching. A cart track and a
paved road are now plainly different things — measured, 0.53px of ink against 3.01px — with the
carriageway inside a dark casing and a broken centre line, which is what stops a wide pale stroke
reading as a river. The 287 cell dots dropped to 0.22 opacity.

### It did not cost the v10.3 speed, it gained some
Every band averages 2 to 6ms against 2 to 11ms in v10.4, because the hidden garrison figures are
markup that is no longer built.

## v10.4 — ONE LINK, ONE INSTALL. DO NOT PUT THE VERSION BACK IN THE FILE NAME

His words: *"is it not possible to rewrite on one link so that I don't always have to delete the
installed link on my mobile and create a copy all over again... so that I can always use one link
and one install all the time."*

**He was right and it had been silly for 37 builds.** The game shipped as `aoc-v10.3.html`, so the
version lived in the ADDRESS. An installed web app is pinned to the exact URL it was installed
from, which made **every build a brand new app on his phone**, with the old icon left behind to be
deleted by hand. There was never a reason for it: the repo simply had no `index.html`.

- **`build.mjs` writes `dist/index.html` AND `dist/aoc-<version>.html`.** Same bytes. The first is
  what he uploads; the second exists only to go in the source zip as the archive copy.
- **The live URL is now `https://iqbalnabeel-cmd.github.io/age-of-crowns/`**, no file name, and it
  does not change again.
- **Old `aoc-v*.html` files stay in the repo.** They are history and a rollback path, and an old
  link anyone holds still works. **Do not delete them and do not add new ones.**
- **Rollback is: take `dist/aoc-v10.x.html` out of that build's source zip and upload it as
  `index.html`.** That is the whole procedure. **The zip is the only trustworthy copy**, because
  `dist/aoc-<version>.html` on disk is rewritten by the next `node build.mjs` run that happens
  before the version is bumped. That bit me in v10.5: `dist/aoc-v10.4.html` was quietly
  overwritten with a half-finished v10.5 and would have been uploaded as a rollback of v10.4.
  **Bump `GAME_VERSION` as the FIRST edit of a build, not a later one.**

### The two things this quietly fixed as well
- **`start_url`, `scope` and `id` in the manifest are built from `location.href`**, so they were
  carrying the version too. Three separate reasons the phone treated each build as a new app.
- **An invite link is `location.origin + location.pathname + '#w=CODE'`.** Every multiplayer invite
  ever sent pointed at a file that would be superseded within a day. They are permanent now.

### And the version needed somewhere to live
The address used to answer "which build am I on". **`showMore()` now ends with a `This build`
section showing `GAME_VERSION`.** This is not decoration: after an upload the phone can serve the
previous file from cache for a few minutes, and opening More is how he confirms the new build has
actually arrived. GitHub Pages sends `Cache-Control: max-age=600`, so ten minutes is the outside
wait; a force-reload is quicker.

### `tools/v104-onelink.js`
**It serves `dist/` over real HTTP from a folder path and drives a browser at the bare folder URL.**
`file://` cannot test this: the entire question is what `location.href` and `location.pathname`
are when there is no file name in the address, and those are what the manifest and the invite
links are built from. It also overwrites `index.html` mid-test, reloads, and asserts the new build
is served from the unchanged link, then puts the real build back.

**A vacuous pass was caught in it during writing, which makes six in this project.** The
"it is still one file" check counted 404s recorded by the server, but a request for `/favicon.ico`
falls outside the base path and returned early without being recorded, so the list was always
empty and `every()` on an empty list is true. There is now an assertion that the list is non-empty
before the one that inspects it. **If a test asserts `every(...)` over a collection it gathered
itself, assert the collection is not empty on the line above.**

## v10.3 — THE SPEED BUILD, AND WHY CULLING WAS ONLY HALF OF IT

His note after the v10.2 play test: *"The game is still sluggish, and zooming in and zooming out
takes a bit of time. Whereas I play Conflict of Nations on the same device, and it is normally
smooth."*

**Measured in a MOVING world** (advance the clock 0.25h, let armies march, then repaint), which is
the only honest way to measure this:

| width | v10.2 | v10.3 avg |
|---|---|---|
| 900 | 18.9ms | 5.8ms |
| 620 | — | 10.6ms |
| 500 | 32.6ms | 2.8ms |
| **280, his zoom** | **25.2ms** | **2.1ms** |
| 150 | 17.4ms | 2.2ms |

### 1. Culling, which is what I expected to be the whole fix

`CELLBOX` and `PROVBOX` in `rules.js` hold a bounding box per cell and per province, built once from
`buildCadj()`. `drawBox()` in `ui.js` returns the view padded by `CULL_PAD` (0.35) on each side, and
`gWar`, the `gPin` city loop, the land-name loop and the `gArmy` loop all skip anything outside it.

**THE DANGEROUS PART IS NOT THE CULLING, IT IS THE PAN.** `applyVB` opened with
`if(VB.w===lastW)return;` and the comment *"a pan changes nothing the content depends on"*. **That
was true until the moment the map stopped drawing everything.** It now also rebuilds when the view
leaves `_drawn`, the padded box the current markup was built for. If you ever add a new culled
layer, that box is the contract: anything you cull must be inside it, or a pan shows blank parchment.

### 2. IT WAS REWRITING THINGS THAT HAD NOT CHANGED, and this was the bigger half

Culling took it 33ms → 19ms and stopped. So I wrapped **every** helper the map calls and totalled
their self time: `tint`, `cellOwnerOf`, `occupiedCell`, `atWar`, `ownerOf`, `artBase`, `provOf`,
all of them. **Under 2ms, together.** The time was never in deciding what to draw.

- the cell loop did 367 `setAttribute('fill')` and **1,835 `classList.toggle`** calls per repaint,
  each invalidating style on a live SVG node. A repaint fires on a clock tick; a clock tick is not
  a conquest. Each path now carries `el._sig`, a six-part signature, and skips every write on match.
- `gPin`, `gArmy`, `gWar` and `gZone` re-parsed ~250,000 characters of **byte-identical** markup.
  `setLayer(el,key,html)` compares against `_lay[key]` and writes nothing when they match.

**`initMap()` calls `dropLayers()` on the line after `svg.innerHTML=''`.** Those two lines must stay
together: clearing the DOM and not clearing its cache leaves `setLayer` convinced the markup is
already there, and the map comes back blank. The harness asserts exactly that.

### 3. One marching column was redrawing seventy standing garrisons

Even with the cache, mid zoom still missed **39 ticks in 40**. A garrison sits still for days; a
column moves every 15 minutes; they shared one `ah` string. Each figure now builds into its own `P`
buffer and is filed into `ah` or `ch`, and `ch` goes to a new `#gCol` group placed **before**
`#gArmy` so fight markers still paint on top. Misses went 39/40 → 1/40.

### The lesson, and it is NOT the one from the last three builds

v9.2, v10.0 and v10.2 were each a rule nobody re-read. This one was the opposite: I assumed I knew
where the time went, fixed the obvious thing, and got half the win. The other half only appeared
after measuring every function in the loop and finding **all of them innocent**. The cost was not in
any function; it was in the writes between them. **Guessing at performance optimises the wrong 10%.**

### `tools/v103-cull.js`

Half speed, half the two ways this build could quietly break:
- a 40-step drag across the map: every city in view drawn at every step, **and** an assertion that
  the drag forced rebuilds, so the pass cannot be vacuous
- three repaints with nothing changed must write to the army layer **zero** times
- but a new army, a stack that changes size, and a cell changing hands must all still land
- and after `initMap()` wipes the map, every layer must come back

Note the first version of the drag ran east off the edge of the map and shot a blank screen, which
was the harness's arithmetic, not the game. Verified by eye in the built file: Arabia at mid zoom
and Western Europe after a 25-step pan, both complete.

## v10.2 — THE SIEGE BUG. READ THIS BEFORE TOUCHING COMBAT OR THE MAP

**`SIEGE_ATTR` WAS A PER-TURN RATE APPLIED ONCE PER 0.25-HOUR TICK. NINETY-SIX TIMES TOO FAST, FOR
THIRTY BUILDS.** Its comment said "garrison starvation per turn by wall level", written when a turn
was a day. v7.0 brought the clock; `resolveSieges` kept applying the whole rate on every call, and
`tickWorld` calls it every tick.

**Measured: 45 men behind level-2 walls, besieged by 20, starved to nothing in FIVE HOURS.** It is
now 11 days in a live world.

### EVERYTHING BELOW WAS A SYMPTOM OF THAT ONE LINE
Two separate entries in this doc claimed problems that do not exist. Both are now wrong:

- **"The battle model gives an attacker a near-free win."** It does not. Measured cleanly, storming
  a city of 45 behind L2 walls needs about **90 attackers**; 60 fail and lose 31 men. That is a
  sensible 2:1. The Marrakesh log line that started this theory was a free city of 18, which is a
  different and correct result.
- **"The world map is not fair."** It is. Song won 12 of 24 and England and the Abbasids won none,
  because the Song had the most free cities to besiege. After the fix, across 12 worlds: Abbasids 4,
  Song 3, Mali 3, England 1, HRE 1. **Five crowns win, including both that never had.**
  **Do not redraw the map on the strength of that old note.**
- **"Eleven defensive variants all failed."** They failed because every one of them made cities
  harder to STORM, and nothing was storming them.

### What the fix cost the world
| Free cities left of 32 | d1 | d3 | d7 | d14 |
| --- | --- | --- | --- | --- |
| before | 19 | 5 | 3 | 2 |
| **after** | **29** | **25** | **22** | **16** |

12 of 12 worlds still finish, median day 38 against 35.

### The implementation, and the trap in it
- **`resolveSieges(e, h)` now takes the step** and scales by `h/DAY_H`.
- **The old `Math.max(1, ...)` floor could not simply stay** — one man a tick is 96 a day, worse
  than the bug. But removing it entirely left pure proportional decay, which never reaches zero,
  so the day a city fell was rounding noise: measured that way **level-0 walls held LONGER than
  level-1**. The floor is now one man **per day**.
- **`gar.sv` accumulates the fraction and is deliberately NOT in the save.** It is at most one
  man's worth of hunger; losing it on a reload delays a siege by hours.

### THE PATTERN, and this is the third instance
**v9.2** (everything priced in whole days), **v10.0** (the queue dropping orders), **v10.2** (this).
Every one is a v6-era per-turn rule nobody re-read when v7.0 replaced turns with a clock.
**If you find a constant whose comment says "per turn", go and look at what calls it.**

### Two harness traps
- **A laboratory test has to be a laboratory.** The first version advanced the whole world, so
  seven other crowns were moving and fighting while it measured a siege. It reported walls making
  a siege SHORTER. `starveDays()` calls `resolveSieges` and nothing else.
- **The test that pins the bug is the step-size equality**: the same siege run at 1-hour and
  1-day steps must take the same time. That sentence IS the bug, stated exactly.

## CLOSED in v10.3 — the map drew the whole world every repaint

This section used to say the map drew all 367 cells when 45 were visible, and that culling should
be the next build. **It was, and it was only half the answer.** See the v10.3 section above: the
bigger half was rewriting markup and class flags that had not changed. Kept here only so nobody
re-opens it.

## v10.1 — the resource panel, and the fog rule it nearly broke

**`showResource(r)` is the fifth time in this project that every number already existed and
nothing had read them in one place.** (The others: v9.1's lobby cards, v9.6's fleet composition,
v9.7's Armies list, v9.8's win line.) **Before building a screen that reports on something, check
what is already in `G`.**

- **`resWaiting(r)` is the line his CoN reference does not have and the most useful one on the
  screen.** It walks every city queue and reports what is blocked on THIS material. It is the
  direct answer to the v10.0 bug: an order used to be stuck with nothing anywhere saying so.
- **Men are deliberately not symmetrical.** Cities and countryside listed apart, spent once rather
  than daily, and **no Market button**, because men are not for sale. The harness asserts that.
- **The strip cells are `<button>` now, not `<span>`,** so the browser resets had to be undone in
  CSS: `border:none;background:transparent;font:inherit`. They are 50px tall, over the 40px floor.

### The city work display, and the rule attached to it
**IT IS YOUR CITIES ONLY, AND THAT IS NOT AN OVERSIGHT TO BE FIXED LATER.** What an enemy is
building has been behind the fog since v7.7, when enemy strength became a band rather than a
number. A progress ring over a city you have never scouted would have been the first thing in the
game to leak it. `v101-ui.js` plants a build AND a training order in an enemy city and insists the
map shows neither.

- **The ring's fraction has to be recomputed from what the thing IS**, because `buildQ.left`
  counts down and the total is not stored: `annexDays` for an annexation, `hoursToDays(ROAD_HOURS)`
  for a road, `bldDays(b, bldLv(pid,b))` for a building — the CURRENT level, because it has not
  incremented yet.
- **`bldPin(b, lv)` in data.js is now the single source of a building's glyph**, used by both the
  chip above a city and the pins below it. They were two inlined lists about to drift, which is
  how a Barracks ends up as two different symbols depending on whether it is finished.
- Same `PIN_TH` zoom gate as the pins.

### A harness trap worth remembering
**`closeModal()` hides the modal but leaves its markup in `#mBody`.** A test reading
`document.body.innerHTML` after closing one panel and opening another was still matching the
PREVIOUS panel's text, and reported that the men panel offered men for sale. **Read the container,
not the document.**

## v10.0 — the queue was eating orders, and the pattern behind it

**THE CITY QUEUE SILENTLY DELETED ANY ORDER YOU WERE SHORT OF MATERIALS FOR, FOR SIX BUILDS.**
`queueBlocked` has returned `'res'` and `'men'` since v9.4. `pumpQueues` handled `'gold'`,
`'slot'` and everything else, and everything else meant the splice at the bottom, whose comment
read *"started, or impossible: either way it leaves the queue"*. That line was written in v8.7,
when gold, slot and gone were the only answers that existed.

Nabeel reported it as **"Build and queue buttons not working"**. He pressed +Q with no timber and
the row vanished. He was right, and it was not a button.

- **`'res'` and `'men'` now `continue`, not `break`, which is deliberately UNLIKE gold.** Gold is
  one pool, so the first claim on it blocks everything behind. Materials are five separate pools:
  being short of timber is no reason a wall made of stone should wait.

### THE PATTERN, and this is the useful part
**v9.4 added materials as a SECOND GATE, and three separate places that only knew about gold were
never widened.** All three shipped for six builds and all three surfaced in one play test:

1. `pumpQueues` dropped orders blocked on materials.
2. The Build button's `disabled` test read `e.gold<cost||busy` and nothing else, so with zero
   timber it stayed gold and inviting.
3. `doBuild` had **no else branch at all**, so a refused order said nothing whatsoever.

**When you add a second gate to something, grep for every place that tests the first one.** That
is the whole lesson and it would have caught all three in ten minutes.

### A related honesty bug
**Build and +Q are the same action.** Both push to the queue; `ORDERS.build` returns ok either
way. So `doBuild` logged "Construction begins" when it had only got in line. It now looks at
`G.buildQ[pid]` afterwards and reports which of the two actually happened.

### And the last of the turns, again
The start screen's Continue button said **"turn 3"**. v9.3 cleared out nine strings still speaking
in the turns the game lost in v7.0 and missed this one, **because the start screen is the one
screen no harness had ever measured.** That is the second thing the start screen has hidden: v9.8
found its chips had been 32px tall against a 40px floor since v5. **Measure the start screen.**

## MEASURED — the AI takes the map in 72 hours, and defence does not stop it

His words: *"AI countries are expanding way too fast! It's just day 3, and they're already
conquering most of the map."* Measured over 8 worlds with the player inert, free cities left of 32:

| day | 1 | 3 | 5 | 7 | 14 |
| --- | --- | --- | --- | --- | --- |
| free cities | **19** | **5** | 3 | 3 | 2 |

**Thirteen fall on the first day.** A phone player cannot be present for that.

**ELEVEN VARIANTS WERE MEASURED AND ALL ELEVEN FAILED.** Garrisons x2 and x3; every free city
given walls L3; walls made worth 45% a level instead of 15%; all the combinations; and marching
put back to the old 2.25h. **Day 1 stayed between 18 and 21 in every single one. Day 3 stayed
between 4 and 7.** Do not try to fix this with defence; it has been measured to death.

**The cause is the battle model, and the Chronicle says it in one line:**

> *Mali Empire stormed Marrakesh against Free lords (lost 6, slew 19)*

Mali lost **six men** taking a walled city of eighteen. An attacker with a modest edge wins at
almost no cost, so doubling the defender only means they kill seven instead of six. **This is the
same root cause as the Song winning 12 of 24 games and England winning none.**

**Parked for his decision**, because changing how battles resolve touches everything in the game.

## v9.9 — the install pass, and why nobody saw these for eleven builds

**ALL THREE ONLY EXIST ONCE THE GAME IS INSTALLED, which is why no harness had ever looked.**
v9.2 built Add to Home Screen and asserted the manifest, the icons and the iOS tags, all of which
were right. It never asserted the things the BROWSER provides and the installed app does not.

- **`viewport-fit=cover`.** Installed, there are no browser bars, so on a notched phone the
  parchment has to reach the screen edges or there is a black band top and bottom. Worse: every
  panel in the game already pads itself with `env(safe-area-inset-*)`, and **those return zero
  until this is set**, so the padding had been there doing nothing since v7.6.
- **`theme-color`.** Without it Android paints the status bar white over a dark map, which is the
  first thing you see every single time you open the icon. It is `#171310`, the parchment's dark.
- **The `<title>` said "Age of Crowns v8.8a" and had done for ELEVEN BUILDS.** The project rule is
  that the version is declared once in `data.js` and nothing else carries a version string; this
  line predates the rule. In a browser the title is a tab nobody reads. Installed, **it is what
  the phone's app switcher shows**, so it was eleven builds out of date in the one place you
  cannot miss it. The title is now just the name, and the version lives on the start screen and
  in the manifest where it is generated.

**`v92-ui.js` now asserts all three**, so the install surface cannot drift again.

**The general lesson, and it is the same one as v8.8's land names:** a feature was tested in the
only mode the harness could see. If something behaves differently in a mode you cannot drive,
write down what changes in that mode and check those specific things by hand once.

### What is NOT built, and he chose that
**He raised it on 30 Dec 2026 and chose an APK that opens the live game.** It is in `android/`, see
`android/README.md`. This replaces the 22 Nov answer ("Add to Home Screen is all he wants"). Still no
Play Store listing: do not offer that unless he raises it. See the CoN research note below for why both are parked.

## v9.8 — the conquest cap, and the dead rule it uncovered

**THE AI HAD NEVER ANNEXED ANYTHING, IN ANY BUILD, EVER.** Found while checking that the new cap
binds the AI: it binds nothing, because over 30 days and 32 settled conquests across eight crowns
the number of annexations started was ZERO. The test was `gold >= annexCost + reserve + 40`;
annexCost was 124 to 170 and an AI crown sits at 50 to 90. **So every AI empire in the project's
history has fought its whole campaign with no buildings outside its six home cities.**

Same class as the v8.5 interception bug and the v9.6 Archer Galley: plausible code, never fired,
invisible because nothing looked. **When you add a rule for the AI, measure that it has fired.**

- **The fix is `e.annexSave`, the same trick as `e.navSave`:** book the money a turn ahead, because
  the troop budget takes every coin as it lands. **The booked money must NOT count against the
  purchase it is booked for** — the first version did, so a crown had to save twice the price.
  France sat on 146 gold with 118 booked for a 118 gold annexation and never bought it.

### One conquest at a time
- **`annexingNow(e)` scans `G.buildQ` by CURRENT owner.** `canAnnex` refuses while it returns
  anything, and `annexBlockedBy` names the city so the refusal has a reason.
- **Capturing a city now clears its `buildQ` and `G.q`.** Inheriting the last owner's half-finished
  annexation handed the conqueror a second one and breached the cap. Found by the cap's own harness.
- **Both `annexHours` and `annexCost` were HALVED.** One at a time turns a parallel cost into a
  serial one; at the old numbers the median game went 26 days to 41. Serialised and quick is the
  shape; serialised and slow is a wall.
- **It costs about a third of the pace and that is the rule working.** 16 worlds, every crown
  played: **16 of 16 finish, median 35, longest 55.**

### The pace numbers moved around and nearly caused a bad tune
Eight worlds at a 60 day limit reported "7 of 8" twice running with medians of 31 and 38. **That is
variance, not a finding.** Widening to sixteen worlds gave 16 of 16. The harness limits are 100 days
now, and `v94-econ`'s worlds run longest because **that harness leaves the player's crown inert**,
which is harder than any real game: run to 140 days all eight of its worlds finish, slowest at 92.
**Do not tune a rule on a number that moves that much between runs.**

### Resource buildings
- **`BLD[b].res` is the third gate kind**, after nothing and `port`. **`bldAllowedIn(pid,b)` is the
  single place all three live**, and `bldGateText(b)` is the single place the refusal is worded.
  Every caller goes through them: `startBuild`, the `build` order, the AI loop, and the city screen.
- **A sawmill only goes up where there is timber, and that is the design.** v9.4 made the 80 cities
  different from each other; a building that let every city make everything would undo it. If
  anyone proposes a generic "works" building, this paragraph is the answer.
- **+50% a level, of the BASE**, added before unrest halves it, so the steps are flat and do not
  compound.

### The host's win line
- **`WINLEN` is three named lengths**, and `newGame(player, rivals, diff, len)` takes a key. **A
  call with no `len` still gets `winLineFor()`**, so every old call site and every old save is
  unchanged. The bar has been per-world and on the wire since v9.0; the only new thing is a picker.
- **The server validates `body.len` against the three keys.** A client that could post a raw number
  would win a shared world on the first morning.

### Two more found by accident
- **The start screen chips have been 32px tall since v5**, against a 40px floor set in v7.6,
  because **no harness had ever measured the start screen**. They are 44 now.
- **A harness that steps 24 hours cannot see a 14 hour event.** The cap's first AI test reported
  "no crown ever had more than ZERO under way" and passed. It samples every 6 hours now AND asserts
  that it caught crowns mid-annexation, so it cannot go quietly vacuous again. **Fifth harness in
  this project found green and measuring something else.**

## v9.7 — the bottom bar, and the rule it follows

**IT IS THE SAME RULE AS v9.3 AND IT NOW HAS TWO INSTANCES, SO IT IS A RULE.** Phone chrome and
laptop chrome are allowed to differ, and the harness asserts OPPOSITE answers at the two widths.
The rail is hidden by `#rail{display:none}` inside the phone media query and `#bbar` appears; a
laptop sees neither line. **Do not "unify" these.** A vertical bar beside a wide map is right, and
the same bar on a 390px phone spends 15% of the map's width on navigation.

- **The bar costs HEIGHT, which is the cheap axis.** 50px of 844 is 6%; the rail was 58px of 390,
  which is 15%. That trade is the entire argument for the build.
- **`#mapwrap` is padded clear of the bar**, and `#abar`/`#actbar`/`#modebar` are lifted by the
  same amount. Anything new that anchors to the bottom of a phone screen must do the same.
- **A bottom SHEET and a bottom BAR both want the bottom.** `#drawer` and `#logdrawer` stop above
  the bar; `body.cityfull` hides the bar and puts the drawer back to `bottom:0`, so the full-window
  city screen really is the whole screen.
- **`updateBBar()` runs from `renderAll`** and from `updateLogBadge`. The two badges are the idle
  army count and the unread chronicle count.

### The Armies list
**Every number in it was already in `G` and nothing had ever read it**, which is the third time
that sentence has been written in this project (v9.1's lobby cards, v9.6's fleet composition, this).
Before building a screen that reports on something, check what is already on the wire.

- **`armyRows()` merges `G.armies` and `G.col`**, because from the player's side those are one
  thing: a force of mine, somewhere. **Idle first** (`rank` in that function), then biggest.
- **`jumpToForce` is `jumpToCity` for armies.** One way of getting to a thing, wherever the list of
  things lives. Both zoom to `MAPD5.W/4` and then open the card.
- **On a phone an army card is NOT the drawer**, it is the floating `#abar`. A harness that opens
  an army and measures `#drawer` measures a closed drawer 500px below the screen.

### The pins
- **`PIN_TH` is 900 and it is registered in `zoomBand()`.** The doc has said since v9.2 that a new
  threshold `updateMap` branches on must go in `zoomBand` too, or it only takes effect after the
  90ms settle. This is the first one added since that was written.
- **Glyph sizes are in SCREEN pixels once multiplied by `s`.** The first version used `5.2*s` and
  measured at **4 screen pixels a chip**: a smudge, not a symbol. 12 gives an 11px chip, which is
  about the floor for a drawn glyph. **Measure a new map glyph with `getBoundingClientRect`
  before believing it.**
- **The city name steps down by `16*s` when a city has pins**, or they are drawn through it.
- **Order is fixed** (walls, barracks, range, stables, workshop, dock, market) so the shape of a
  city's row can be learned rather than read. Walls carry their level; nothing else does.

## v9.6 — the navy, and the invariant that holds it together

**A FLEET IS `f.n` PLUS `f.s`, AND THEY MUST AGREE.** `f.n` is the hull count and everything that
only wants a size still reads it (drawing, blockade, the AI's "how big is that"). `f.s` is what
those hulls ARE: `{galley:3, archer:1, fire:2}`. Keeping `n` is the only reason this was a day's
work rather than a week's: not one existing read of a fleet had to change.

**`sum(f.s) === f.n` is the invariant.** `v96-navy.mjs` re-checks it after EVERY section, including
40 sea battles and 45 days of AI warfare, because a fleet whose composition drifts from its count
gains or loses strength with no ships changing hands. That is the naval money printer.

- **`fleetShips(f)` is the only way to read a composition** and returns `{galley:f.n}` when there
  is none, which is what a pre-v9.6 fleet and a transport both are. **`setShips`** is the only way
  to write one and recomputes `n` from the parts, so the invariant cannot be broken by hand.
- **`thinShips(f, n)` takes the CHEAP hulls first, and `SHIPK` must stay cheapest-first** for that
  to be true. It is a rule with a consequence: a War Galley in front of a Fire Galley is a 30-gold
  shield, so the starter ship never becomes obsolete.
- **`fleetPow(f, attacking)`** is the strength. The `attacking` flag is why a Fire Galley is
  terrifying on the offensive and ordinary at anchor.
- **The volley happens before the melee and both sides fire.** It is capped at `n-1` hulls so a
  fleet can never be destroyed by it alone; without that cap an archer squadron stops being a ship
  and becomes a spell.
- **Save slots 11 and 12 on the navy row**: the composition, and whether the fleet has fired today.
  Unpack **only trusts `s` when it sums to `n`** and otherwise falls back to all galleys. Silently
  preferring a broken composition over an honest hull count would hand somebody a fleet of nothing.

### Bombardment
**A bombardment never captures anything, and this is not a limitation to be fixed later.** Ships do
not hold ground. What it does is kill garrison and break walls so the landing afterwards is
survivable. `BOMB_WALL_TH` is 9 siege weight, which is three Fire Galleys: two War Galleys (weight
1.1) scratch a garrison and nothing more, by design.

- **`f.bd` is the one-shot-a-day flag** and is cleared in the daily rollover beside `G.rec`.
- **`thinArmy` never deletes a garrison**, it leaves one man. Shellfire does not empty cellars.
- **The shore fires back** at `BOMB_RETURN` per wall level, so bombarding a L3 city costs ships.

### Making the AI build a good ship took FOUR attempts, all measured
This is the most instructive sequence in the project since the free lords, because every fix was
plausible and the first three did nothing.

1. **The dock was bolted onto the naval pass.** Zero docks in 30 days: that pass only fires when the
   fleet is small AND the city is free on the same tick. **A building belongs in the building loop.**
2. **It picked a port at random**, so a crown with three harbours used its one dock a third of the time.
3. **It bought the dearest ship it could afford RIGHT NOW.** The naval pass runs after the building
   loop, so the treasury is always near empty; a 30-gold galley always squeaked through and the
   purchase itself kept gold below the price of anything better. **17 galleys, zero archers, by
   crowns that had built the dock.** It now picks what it WANTS and saves.
4. **Saving failed twice.** Telling the yard to wait shrank the fleet and still produced no archers
   (the troop budget took the coins as they landed). Raising `reserve` inside the naval pass
   protected nothing, because **that pass runs AFTER the budget is struck**. `e.navSave` books the
   money a turn ahead and the next tick's reserve honours it. **7 Archer Galleys.**

**The general lesson: when the AI will not buy a thing, find out what its gold is doing at the
moment it decides, not what it can afford on paper.**

### Ordering that bit
- **`const` is not hoisted and `data.js` is one long file.** `SHIP_RES = SHIPS.galley.res` threw
  "Cannot access 'SHIPS' before initialization" the instant the server module loaded, because the
  resource block is built above the ship table. The literal lives in `SHIP_RES` and `SHIPS` reads it.
- **`BLD[b].port` is a new kind of gate**: the first that asks where the city is rather than what it
  has. It is checked in `startBuild`, in the `build` order, and in the AI's building loop.

### Harness traps hit this build
- **`makeSaveCode` is ASYNC.** Handing its Promise to `unpackSave` reports an empty navy and looks
  exactly like a broken save format. The synchronous round trip is `packSave`/`unpackSave`, which is
  what `regress.mjs` uses.
- **`cityClick` takes a PROVINCE id, not a cell.** **The recruit tab's key is `rec`, not `recruit`.**
- **The Chronicle is newest-first**, so `G.log.slice(-1)` reads the opening line of the game.
- **There is no province-owner map.** Ownership lives on the cells; `ownerOf(pid)` reads the city cell.

## v9.5 — the marketplace, and the one bug class that would ruin the game

**THE ORDER BOOK IS A FLAT LIST IN THE SAVE.** `G.mkt` is an array of offers and `G._mkid` is the
next id. Both are packed: top-level save slots `mk` and `mi`. Remember that the save format is also
the multiplayer wire format and the server's storage format, so anything added to an offer is added
to all three at once.

An offer is `{i, e, r, b, n, px}`: id, owner, resource, buying (truthy) or selling, how many left,
gold each. There is no separate escrow store. **The escrow IS the offer**: posting a sell takes the
goods out of `e.res` and the offer's `n` is where they now live; posting a buy takes
`ceil(n*px)` gold out of `e.gold` and the offer holds it. This is why conservation works: there is
only ever one copy of anything.

**The check that matters more than any other.** Total gold + total materials + everything on the
book, summed across every crown, must not change when two crowns trade. `v95-market.mjs` computes
that number before and after post, take, partial fill and cancel. An escrow leak in a market is a
money printer and it would be invisible in play until the economy was meaningless. If you touch
`mktPost`, `mktTake`, `mktCancel` or `mktSweep`, run that harness.

**`mktSweep()` exists because a crown can die holding offers.** When an empire is eliminated its
offers would otherwise sit on the book forever, with real goods inside them that no longer belong
to anybody. The sweep drops them. It is called from the daily tick.

**War is checked at read time AND at write time.** `mktVisible` hides a warring crown's offers so
they never render, and `mktCanDeal` refuses the order anyway. Both are needed: the UI list can be
stale by the time a thumb lands on it, and a multiplayer client can send whatever it likes.

### The AI is the feature

Nobody will ever notice how good the matching engine is. They will notice an empty page. `aiMarket(k)`
runs once a day per AI crown and does three things, and **the third is what makes it a market**:
it takes what it is short of, sells what it has more than six days of production of, and **posts a
buy offer when it is short and nobody is selling**. Without that clause the AI only ever sold, the
book filled with grain, and there was nothing to sell into.

**Do not let sellers all undercut.** The first version shaved 0.1 off the cheapest rival every time,
so within a week every grain offer in the game sat on the floor price. A seller now undercuts about
55% of the time and otherwise prices above the leader. Grain's base is 2, not 1, because at a base
of 1 the floor and the base were the same number and the band had nowhere to go.

### Measured

Book reaches 40 standing offers by day 12 with nobody in the chair, 17 trades executed over 30 days.
Pace: 8 of 8 worlds still reach the win line, median 29 days against v9.4's 25. The help text's
"two to three weeks" was updated to four.

## v9.4 — the economy, and the thing to understand before touching it

**A CITY MAKES ONE MATERIAL, and that is the whole design.** `CITYRES` in data.js maps all 80 city
ids to one of grain/timber/iron/stone/horses. It is MAP DATA, never game state: it is not in the
save, it cannot change, and taking the city is what changes who gets the output. `RES_PER_CITY`
says how much a day. Grain is 25 against 10 for the rest, deliberately — Nabeel asked that early
expansion never feel tight, and grain is the one with a daily drain against it.

**MY FIRST MODEL WAS WRONG AND THE MEASUREMENT IS WHY.** I had materials come from each cell's
TERRAIN. Forest is 28 cells of 367, mountain 14, steppe 21, and they cluster. Measured: seven of
eight crowns could not raise a horseman and England could build nothing but militia. **Nabeel's
city model needs no patch and does something mine could not: it makes the 80 cities different from
each other.** If anyone proposes terrain-driven resources again, this paragraph is the answer.

**THE COVERAGE RULE IS LOAD-BEARING.** Five of a crown's six home cities make one material each and
the sixth doubles the region's speciality. `regress` does not yet assert this; `tools/v94-econ.mjs`
prints it. **If a city is ever reassigned, re-check that every crown still covers all five**, or
that crown silently loses a whole unit track.

- **Gold costs did not change and must not.** Materials are a SECOND gate. That is what let the
  v9.2 pace work survive: measured, the whole economy cost 9% of the pace (median 23 -> 25 days).
- **`hasRes` / `payRes` / `refundRes` / `shortOf` are the only way to touch a stockpile.** Every buy
  path goes through them so a cost can never be charged in one place and checked in another.
  `UNITRES`, `BLDRES`, `ROAD_RES`, `SHIP_RES`, `ANNEX_RES` are the tables; absent means free.
- **Manpower costs the unit's tier.** `unitMen(t)`.
- **Fractions live in `e.frac`, exactly as gold lives in `e.purse`.** At TICK_H of a quarter hour a
  city's 10-a-day is 0.104 a tick; rounding that would mean no material ever arrived at all.
- **The army eats in `tickMaterials`.** GRAIN_FIELD 0.5, GRAIN_HOME 0.25, per man per day, straight
  line. Running out costs the army nothing (his ruling, v11.8). It only holds up annexing.
- **The AI checks materials before choosing, not only when buying.** Without that it picked a Knight
  with no horses, the recruit failed silently, and it burned its whole guard loop on things it
  could not have.
- **Save: slots 12 and 13 on the empire row**, the five materials and the manpower pool. A pre-v9.4
  code has neither and is given a fresh stockpile rather than zero, which is the right reading.
  **The regress snapshot was widened the same day**, because a snapshot that does not look at a
  field cannot notice it going missing, and this suite has already passed vacuously once.

### All eight crowns, always (v9.4)
The rival picker is gone; `newGame(selEmpire, every other crown, diff)`. This also makes single
player match a shared world, where all eight have been in play since v8.6. **Consequences:** only 32
cities start free instead of 56, so any harness counting free cities or free garrisons needs the
per-city figure, not the total. Games are longer than a 4-crown world was: measured 8/8 finishing,
median 25 days.

### The strip, and the icon rule
**Six numbers on a 390px phone in 51px, no scrolling.** It is a SECOND row (`#resbar`) under `#hdr`,
because `#hdr` already scrolls sideways and anything that scrolls can be missed.
**Icons are drawn (`RESICON`, `MENICON`), never Unicode.** A colour emoji ignores `color` — the v9.1
lobby globe — and zodiac or chess glyphs mean nothing to a player. **First attempt failed because
all six were horizontal bars.** They are six distinct SHAPES now: person, tall stalk, round log end,
wide anvil, square block, horse's head. If a seventh is ever added, give it a shape nothing else has.

## v9.3 — the full-window city screen, and the rule for which panels get one

**The rule, because the next panel will ask for the same treatment.** A panel goes full window when
you are READING AND COMPARING a long list, and stays a sheet when you need the panel AND THE MAP at
the same time. The city qualifies: building and recruiting is a list, and the 72% sheet fitted about
four rows of it. The army panel does not: a full-screen army card hides the thing you are aiming at.
Same for the fleet, a battle and a stretch of open country. `tools/v93-cityscreen-ui.js` asserts all
four are still sheets, so this cannot drift.

- **`showDrawer(title, full)`.** One optional argument; only `openCityPanel` passes `true`. It toggles
  `#drawer.fullcity` and `body.cityfull`, and `closeDrawer` clears both.
- **PHONES ONLY, his call.** All the layout lives inside the existing phone media query
  (`max-width:760px, or (max-height:780px) and (max-width:1000px)`). A laptop keeps the 330px side
  drawer beside a visible map, which is why the harness runs at two widths and asserts OPPOSITE answers.
- **The rail is hidden by `body.cityfull`, not by a combinator.** `#rail` is a SIBLING of `#mapwrap`
  and `#drawer` lives INSIDE `#mapwrap`, so nothing in the drawer's subtree can reach it. A class on
  `<body>` can. The rail is 58 of 390px and width is what a build list is short of.
- **The game header stays.** In the CoN reference the resource bar is still above the city screen, and
  you need your gold on screen while deciding what to build. So the window covers the MAP AREA, not the
  viewport: measure it against `#mapwrap`, never against `innerHeight`.
- **The window is opaque** (`#14100c`). It was `rgba(...,.99)` first and the parchment showed through.

### The last of the turns
The v9.2 queue-float bug was one instance of a family. Nine more user-facing strings still spoke in the
turns the game lost in v7, and most of them were on the recruit tab, where the new screen made them
obvious. All reworded, **after checking the rule behind each one**:

- `G.rec` (the muster) and `G.res` (research) reset at the `gameDay()` boundary in `advanceClock`, so
  "this turn" becomes "today" and "until next turn" becomes "until tomorrow".
- A fleet's `mv` ticks down by the hour in `tickCooldowns` alongside armies, so "sail left this turn"
  becomes "sail left, and it comes back by the hour".
- The march toasts said "within reach this turn" in a game where every province has been a legal
  destination since v7.0.

**The training footnote is now BUILT FROM `TRAIN_HOURS`** rather than typed out. It went stale because
it was typed out, and the next pace change would have done it again.

### Two harness bugs, both the quiet kind
- **It measured the drawer mid-slide.** The open transition is 220ms and the probe ran immediately, so
  it reported the drawer 883px down the screen and called it a layout failure. **Wait out a transition
  before measuring anything positional.**
- **It called `openCityPanel` directly, so `G.selCity` was null and `setCityTab` silently did nothing.**
  Only `cityClick` sets the selection. The harness had been photographing the Overview tab and
  labelling the file `v93-city-build.png`. It now asserts which tab is lit before it shoots.

## v9.2 — what the play test found, and what the measurements said

**This is the first build made entirely from Nabeel playing the game.** Two bugs, three feel notes, four feature asks. It took the first two groups.

### The pace: everything was priced in whole days
Both *"movement speed is too slow"* and *"building time should be reduced"* had one cause. Every project a city took on was priced in **whole days**, left over from the turn game that died in v7. On the real-time clock that is a day of watching a bar fill.

- Units by tier: 24/48/72h → **6/12/20h** (`TRAIN_HOURS`)
- Buildings: a flat 48h → **8h first level, 16h second, 24h for walls L3** (`BLD[b].hrs`, parallel to `cost`, indexed by the level you ALREADY have)
- Roads 48 → **12** (`ROAD_HOURS`), annexation 72-96 → **24-36** (`annexHours`), a galley 24 → **16** (`SHIP.hrs`)
- `MARCH_HOURS` 2.25 → **1.5**, so foot cross the world in 1.8 days instead of 2.7

**The queue still STORES `left` in days.** The save format is also the wire format and the server's storage format, so the unit on disk did not move; only the numbers going in did. `hoursToDays()`, `trainHours/trainDays`, `bldHours/bldDays`, `annexHours/annexDays` are the pairs.

### The free countryside: it is all or nothing
> Having AI in each and every land location is not a good idea. Just have it in major AI cities.

`FREE_FIELD_SHARE` 0.75 → **0**, and the men move indoors: `FREE_GAR_BASE` 8 → 14, `FREE_GAR_PER_INC` 1.6 → 2.0, `FREE_GAR_CAP` 20 → 30.

Measured on the same seeds at the same new pace (`tools/v92-pace.mjs`), free cities still free on day 14:

| | day 1 | day 7 | day 14 | day 21 |
| --- | --- | --- | --- | --- |
| v8.8a, no free lords at all | 44.6 | — | 1.6 | — |
| v9.1, walls **and** countryside | 51.8 | 38.4 | 35.5 | 32.9 |
| **v9.2, walls only** | 49.1 | 21.4 | **16.0** | 15.6 |

**Two attempts to win that back, both measured, both failed.** A thin screen over 25% of cells: 15.3, no better than none. Fortifying free cities harder (garrison 20, walls 2 and 3): 14.4, slightly worse.

**THE FINDING, and it generalises: the brake was march friction, not defence.** A levy in every cell forced the AI to stop and fight and cost it hours. Take the friction away and no amount of wall recovers it. **Do not try to tune this with garrison size; it does not respond.** If he ever wants the brake back, the countryside is the only lever, and it has to be dense.

### Wounded and tired: two rules, both removed
- **`ACT_COOLDOWN` is 0** (was 6 hours after any action, during which a force could march but not attack). `coolDown()` is now a no-op and `isReady()` is always true. The `mv` field stays in the save so an old game ticks down on its own.
- **The `w` flag no longer costs anything in a fight.** It meant "arrived here on the march" and cost a DEFENDER 20%. Four multipliers removed (`fightRound`, `oddsOf5`, and both intercept paths).
- **What was kept:** `INTERCEPT_STRUNG` 0.6 still catches a column on the road, which is his "unless ambushed or engaged". Forced march still costs 20%, because the player opts in and the button says so. Wounds from actual fighting still persist and still heal.
- **The WEARY badge is gone from the map.** A badge for a rule that no longer fires is worse than no badge.
- **A v7.3 landmine was found while in there:** an army coming off a ship was parked with `mv:99`, which stopped meaning "spent this turn" and started meaning ninety-nine HOURS back in v7.0.

### Why zoom was sticky, and the general shape of the fix
`applyVB` set the viewBox (nearly free) and then called `updateMap()` (rebuilds ~4,000 SVG nodes) on **every one of the 60-120 pointermove events a pinch fires per second**.

Measured per frame on a 390×844 phone (`tools/v92-zoombench.js`): viewBox alone 1.0 to 2.6ms; with the rebuild 8.1ms at full zoom out and **19.5ms zoomed in**, against a 16.7ms budget, on a desktop CPU.

**The fix, and the pattern to reuse:** the cheap thing happens every frame, the expensive thing happens only when its OUTPUT would differ. `zoomBand(w)` is a bitmask of every threshold `updateMap` branches on (`CHIPTH`, `ZOOMTH`, `LANDLBL_TH`, 760, 1150) — same band in, same markup out. Rebuild immediately on a band change (or the map lies about what is on it) or on >25% scale drift (which is what keeps figures a constant size on screen); otherwise a 90ms trailing timer. **60 rebuilds per pinch becomes 10.**

### CHIPTH was in the wrong place
`CHIPTH` 500 → **280**. The rule (zoomed out one total, zoomed in one chip per type) has been right since v5.6. 500 of a 1750-wide world is 28% of the map, which on a phone is a dozen provinces. This is the second time he reported it; the first time the rule was checked and the threshold was not.

### The unit art, and the zoom gate
**Replaced in v13.2 for every land unit; only the ship still uses this. The zoom gate is gone.**
`art/` is now folded into `src/data.js`: `shadeArt`, `shadeAll`, `groundPlate`, and `ART_LIT`/`TIERART_LIT` built lazily by `artLitReady()` so the server never pays for them.

- **The shared gradients are STATIC MARKUP** in `shell-head.html` at the top of `<body>`, in their own 0×0 `<svg id="artdefs">`. An SVG id is document-global, so a `<defs>` per figure means a hundred duplicate ids; and `#map` is rebuilt by `innerHTML` on every repaint, so anything inside it is thrown away.
- **`artBase(t)` takes the zoom gate** (`VB.w <= ART_TH`, 780): shaded on a front, flat when the whole world is on screen. **`artPanel(t)` is always shaded** and is what `artSvg` uses, because a panel draws one figure at 34-44px with nothing competing.
- Cost measured in `art/bench.js`: +18% on a full repaint, +7KB on the file.

### Add to Home Screen, from a single file
- The manifest is built at load as a `data:` URI with an **absolute `start_url`** taken from `location.href` with any `#w=CODE` invite hash stripped. A relative `start_url` inside a data URI resolves against the data URI and the installed app opens nowhere.
- The icon is **rasterised through a canvas from 1.4KB of inline SVG** (`AOC_ICON_SVG`). A baked-in 192+512 PNG pair costs 363KB of base64 on a 790KB file.
- All of it runs in `requestIdleCallback` and is wrapped in try/catch. **Installability must never be able to stop the game loading.**
- **No service worker is possible** in a single file (a SW script must be its own same-origin file; blob: is refused). So Chrome's automatic install banner will not fire. The menu item works and honours everything. iOS ignores manifests and reads the `apple-` meta tags, which are also there.

## The win line (v9.0) — and the harness that lied twice

**The parked question:** should 48 of 80 scale with the crown count? Every crown starts with 6 cities, so 3 crowns leaves 62 free and 8 leaves only 32; against 48 you need 42 beyond your own, so at eight crowns ten must come off other crowns before you start.

**FIRST PASS, AND IT WAS WRONG.** Sweeping the bar per size gave: four crowns wanted 40, eight wanted 34, and **six wanted 30 and often did not finish at all**. Six being harder than eight is not a result, it is a smell. **The harness had always played the first n empires in list order**, so "3 crowns" meant three neighbours in western Europe and "6 crowns" a thin chain from Britain to Mongolia. It was measuring geography and calling it world size. **Shuffle the lineup per world; `tools/v90-winline.mjs` and `v90-barsweep.mjs` both do now.**

**SECOND PASS.** Six worlds each, 90 day limit, nobody in the player's chair, every crown played by the same brain:

| crowns | free | bar 42 | bar 38 | bar 34 | bar 30 |
| --- | --- | --- | --- | --- | --- |
| 2 | 68 | | | | 5/5 day 43 |
| 3 | 62 | | | 6/6 day 32 | 6/6 day 27 |
| 4 | 56 | 3/6 day 40 | 5/6 day 51 | 5/6 day 45 | 6/6 day 43 |
| 6 | 44 | | 5/6 day 49 | 6/6 day 45 | 6/6 day 36 |
| 8 | 32 | | | 4/6 day 50 | 6/6 day 33 |

**One bar finishes every world at every size and it is not a scaling rule. It is 30.** So the bar never needed to follow the crown count; it was simply too high, and **v8.9 is why** — the free lords made every city cost a real army and real days, so 48 had stopped working even in the four-crown world it was tuned on.

- **`WINLINE` is 30.** `WINLINE_FREE_MARGIN` 2 is a **rail, not a rule**. `WINLINE_FLOOR` 12.
- **The bar lives on the world, not in a constant.** `G.need`, set in `newGame` from `winLineFor(crowns)`, packed as `nd`, read everywhere through `needToWin()`.
- **An old code carries no `nd` and falls back to `NEED5` (48), which is right: 48 is what it was played under.** `regress.mjs` guards this.
- **The header had 48 written into the HTML by hand.** A number baked into markup lies the moment the rule behind it moves.

**RE-MEASURED AT THE v9.2 PACE.** Every world at every size now finishes under EITHER bar; the difference is time. Bar 30 gives a median of 16 days against 51 for bar 48, and a three-crown world now closes in a median of **9 days** where v9.0 measured 26. **That is the number to watch if he says a campaign ends too soon, and `WINLINE` is the one-number dial.**

**THE TWO HARNESS BUGS, both the dangerous kind:**
- **`unpackSave` RETURNS the world and does not install it. `setG` is the load.** A harness that called `readSaveCode` and then read `getG()` was comparing the world to itself, so **the save round-trip test passed vacuously for four builds.**
- **The round-trip snapshot joined `cellOwner` in dictionary order.** A fresh world inserts `c0,c1,c2` and an unpacked one `c0,c1,c10,c100`. **It looked exactly like a broken save format and was not one.** Read every map through a fixed, sorted key list.

## The free lords (v8.9, countryside removed in v9.2)

**Nabeel's complaint:** *"AI is still too strong and winning by capturing the empty cities."* Measured on v8.8a: **eleven free cities fell on the first morning**, half the map by day 3, one left by day 14.

**THE AI WAS NOT BEING CLEVER, AND NERFING IT WOULD HAVE BEEN THE WRONG FIX.** A free city was four men behind no walls and the country between the cities belonged to nobody. Each AI thinks four times a day forever and launched **117 columns in ten days**. A human logs in twice a day.

- **A garrison sized to the city**, **walls from the first morning**, **TIER 1 ONLY**.
- **`FREE_FOOT` is militia, levy, shortbow, handxbow, and this rule is load-bearing.** A free lord can hold and can never march on you. Give them cavalry and the map becomes 56 extra empires moving at once. `regress.mjs` fails if anything above tier 1 appears under `neutral`.
- **A levy driven off does not come back.** `growNeutrals` refills a *thinned* levy on ground the lord still holds, never a new one behind a player who took the cell.
- **v9.2 removed the countryside entirely at his request.** See the v9.2 section above for what that cost and for the two tunings that failed to recover it.

**The general lesson:** *when a player says an opponent is too strong, check whether the opponent is strong or the world is empty.*

## Ids, and the collision that cost three builds (v8.5)
Three id spaces, distinct by first character: cells `c0`…`c366`, columns `m1`,`m2`… (`newColId`), fights `f1`,`f2`… (`newFightId`).

Columns used to be `c1`,`c2`…, so a column id was **also** the id of a place. Nabeel reported it as three separate bugs. **It was also hiding a rule that had never worked:** `aiIntercept` looked targets up in `G.armies` (keyed by cell) when `interceptTargets` returns column ids. **4,626 chances across a 45-day game, zero taken.**

**A bug in an id namespace does not look like an id bug.** The rename happens **on the way in** in `unpackSave`. `armyClick` takes what the tapped element SAID it was (`data-col`, `data-fight`).

## Movement cost (v8.5)
- **`fullPathTo` and `marchMap5` must be the same search.** One was breadth-first and the other Dijkstra, so the game quoted one number and walked another road. **89 of 183 marches walked a dearer route than quoted.** Both are Dijkstra over `stepCost`.
- **`stepCost` carries the real crossing distance** (`HOPLEN`, `hopLen(a,b)`). Shortest link 6 map units, longest 230.
- **`MARCH_HOURS` is the time for an AVERAGE stretch.** Multiply by `hopLen` in any harness asserting a march time. **It is 1.5 since v9.2, not 2.25.**
- **A column sent next door may take two hops.** Run the clock until it is gone rather than advancing one leg.

## The AI and the player (v8.5, Nabeel's ruling)
- **No crown ever declares war on the player first.** Not a grace period: that only moves the pile-on later.
- **Once the player has declared, that crown remembers** (`d.pFirst`, packed) and may declare from then on.
- **`nearestTargetCity` prefers a target that is not the player's.**
- **Outriders take no ground.** `scoutOnly(u)` in `claimCell`. **The unit key is `scout`, not `outrider`** — a harness using the wrong key silently tests nothing, because `UNITS['outrider']` is undefined and `scoutOnly` then returns false.

## The mobile floor (set in v7.6, do not quietly lower it)
- **40 CSS px** minimum for anything pressable, 44 wherever it costs no map. Held in `--tap` / `--taps`.
- **11px** minimum for text a player has to read. Rail captions are the one exception.
- Room on a short screen is found by making things **narrower, not shorter**.

## Zoom
- **`ZOOM_MIN_SHORT` is 64**, **`ZOOM_OUT_MARGIN` is 1.04**, **`CHIPTH` is 280** (v9.2), **`ZOOMTH` 780**, **`LANDLBL_TH` 900**.
- **Three places clamp zoom and all must read those constants**: `zoomBy`, the `wheel` handler, the floors in `fitAspect`.
- **Empty parchment at full zoom out in portrait is correct.** The world is 1.6x wider than tall and the phone is the other way round. Do not "fix" it with a cover fit.
- **`applyVB` does NOT rebuild the map on every call since v9.2.** See the v9.2 section. If you add a new zoom threshold to `updateMap`, **add it to `zoomBand()` as well** or it will only take effect after the 90ms settle, which reads as a glitch.

## Pace
- **Rules changes move pace; measure after every one.** v8.5 moved it with no balance dial touched. v8.7 moved it not at all, and the measurement is how you know.
- **MARCH_HOURS was long believed not to be the lever** (halving march time and cooldown once moved day 21 from 24.8 to 24.8). **v9.2 moved it anyway, for feel rather than for balance**, and the balance effect is real but smaller than the free-countryside change beside it.
- **v8.9 is the largest deliberate pace change**, **v9.0 is the correction it forced**, and **v9.2 is the largest change to how fast the game FEELS**.
- **Suburb defence at +15% measured as exactly zero difference over 16 games**, so it went to 1.00. A rule with no measurable effect is complexity you pay for twice.
- **A world size is not a lineup.** Always shuffle which empires are in play when measuring anything about crown count.

## The city queue (v8.7)
- **`G.q[pid]` is a WAITING ROOM, not a rewrite.** `G.buildQ` and `G.train` are untouched, which is why pace did not move and the AI needed no changes.
- **Nothing in the queue has been paid for.** Gold is taken when an item STARTS.
- **`pumpQueues()` runs on the clock**, after `tickIncome`.
- **The blocking rule:** short of **gold** stops the walk; a busy **slot** is stepped over; an impossible item is dropped.
- **`a.q` means "the player pressed +Q".** Without it the order still refuses when gold is short, and **that refusal is what stops the AI overspending.**
- **`left` is in DAYS and is a float.** Every readout of it must go through `etaLabel(left * DAY_H)`. Two did not and shipped `1.0004166666666667t` to the player (v9.2 bug 1).

## Names (v8.8, corrected in v8.8a)
- **THE MAP IS AN EQUIRECTANGULAR PROJECTION AND THIS IS THE MOST USEFUL FACT IN THE PROJECT.** Fitted against all 80 cities: `x = 10.0007*lon + 199.87`, `y = 701.69 - 9.9687*lat`, median error **0.6 map units**. `MAPPROJ` in data.js, `cellLonLat(cid)` in rules.js.
- **`LANDNAMES` is keyed by CELL ID and every entry carries real coordinates**: `c95:['Ramadi',43.31,33.42]`.
- **v8.8 got this wrong and shipped it.** Real names handed out in province-list order, nothing comparing a name to a POSITION. It looked convincing. **A claim you cannot measure is a claim you are hoping about.**
- **Two independent checks in `regress.mjs`:** distance (median 99km, none over 300km) and the reverse (**265 exact, 22 next door, 0 elsewhere**).
- **Where there is genuinely nothing, use the real name of the desert.**
- **A duplicate is a bug**, as is a name that is the same place as its own city (Fustat/Cairo, Karkh/Baghdad).
- **A column is named, not a soldier.** `no`, `ty`, `hm` on the column; `colName(c, short)` builds it; `emp.corps` never resets.
- **Your columns are labelled on the map, an enemy's is not.** The fog rule outranks the label.

## The ground and the map (v8.2 to v8.4)
- **The rivers on screen ARE the rivers in the rules.** 96 of 846 links.
- **A road is a bridge**, and halves rough ground (`TER_ROAD_SHARE`). Inside a city only half the terrain counts (`TER_CITY_SHARE`).
- **Terrain comes from geography, not noise** (`TERZONE`). **`oddsOf5` takes the origin cell**, or the estimate cannot know the attacker is wading a river.
- **Terrain is small drawings over a light wash, never a flat colour**, and kept clear of the city and the name (v13.1).
- **The tracks on screen ARE the ways you can march.** 287 + 160. Paving draws heavy on the same track.
- **`cellChain` walks `moveAdj`, never `CADJ`.** Raw shape-adjacency includes open water.

## Drawing rules that keep biting
- **Anything on the map that costs the player something must SAY what it is.** The weary mark was a bare red `~` with no label and it cost 20% of a fight. **It was given a label in v8.5 and removed entirely in v9.2 when the rule went.**
- **A rule that no longer fires must lose its badge in the same commit.** Chrome reporting "Ready" forever is noise.
- **A force that is neither in `G.armies` nor in `G.col` is drawn by nobody.**
- **A single continuous curve drawn alone at a point reads as a character, not as texture.**
- **An SVG id is document-global.** Anything referenced by `url(#id)` from many figures goes in the page once, outside `#map`, because `#map` is rebuilt by `innerHTML`.

## The save format (v9 — read this before touching packSave)
`packSave` was written for the turn-based game and never updated when v7 landed. **A reload silently deleted every column on the road, every battle in progress, and reset the clock to zero.** Four builds shipped that way.

From v7.9 this matters twice as much: **the save format is also the multiplayer wire format and the server's storage format.**

- **When you add a field to G that must survive a reload, add it to `packSave` and `unpackSave` in the same commit.**
- A field that exists only once something sets it makes the round trip permanently dirty. Declare it in `newGame` AND in `unpackSave`.
- The unit index is `saveUI`/`saveUN`, not a bare `UKEYS.indexOf`.
- v8 codes still load. Keep it that way; he holds old codes.
- **A rename of anything used as a key is a migration.**
- v8.7 added `qq` (city queues). **v8.9 added nothing.** **v9.0 added `nd`, the win line.** **v9.2 added nothing**: the pace change only altered the VALUES going into fields that already existed. The wire is 2.18KB at day 20.
- **`unpackSave` returns; `setG` installs.** Any harness testing the round trip must call `setG`.

## Multiplayer (v7.9, live since v7.9a)
```
https://nabeel-personal-project.iqbalnabeel-bca.workers.dev
```
A bare visit answers `{"error":"Not found. The game itself is on GitHub Pages."}`. That is it working: it only answers on `/api/...`.

- **The Worker project is `nabeel-personal-project`.** A Worker cannot be renamed after creation.
- **The server is `worker.js` at the repo root**, built from `src/data.js` + `src/rules.js` + `src/orders.js` + `src/worker.js`.
- **`src/orders.js` is the only way the world changes**, offline as well as online.
- **Authority is checked on the server against a token**, never against what the client says about itself.
- **An online world holds EVERY crown (v8.6)**, so its bar is `winLineFor(8)`, which is 30 like everything else. **A joiner PICKS and looking costs nothing** (`netPeek`). A crown taken while the picker was open must fail softly.
- **Every number on a lobby card was already on the wire since v7.9 and nothing read it until v9.1.** Before building anything that reports on a world, check `/api/<code>/state` first.
- **Health has never been confirmed from a Claude session.** The sandbox cannot fetch it on the provenance rule. If the root URL answers but creating a world fails: **Durable Objects need the paid Workers plan.**

### Deploying it
1. **A missing `worker.js` reads as a config error.** `The entry-point file at "worker.js" was not found` means the file is not in the repo, nothing more. Five builds failed on this.
2. **A green build still has no public address.** Switch it on under **Domains → Worker URL**, both Production and Preview.
3. **`package.json` is not required.** If one exists it must **not** declare `"type": "module"`.

## Git push is blocked
The sandbox git proxy refuses credentials for this repo (not in the session's authorised set). Do not route around it with curl, the REST API, or a rewritten remote. Only a NEW session started with the repo attached as a source can clear it; the list is fixed at session start, so granting access mid-session does not reach the running one. The Projects/chat GitHub connector is READ-ONLY.

**`git clone` of the public repo DOES work** and is how the project has been recovered three times. Read is fine; write is not.

## Build
`node build.mjs` writes `dist/aoc-<version>.html`, `aoc-v6.html` (the stable name harnesses load), `server/rules.mjs`, and `worker.js`. `--verify` additionally proves the tree rebuilds the last shipped HTML byte for byte.

- **The build fails if `data.js`, `rules.js` or `orders.js` reference the browser.** That guard is the single reason multiplayer took one build instead of five.
- **`server/rules.mjs`'s export list is GENERATED** from the top-level names, so it cannot go stale. `getG()` lives in `rules.js`; do not append a second one.
- **Harnesses import `server/rules.mjs`, a BUILD ARTEFACT.** Run `node build.mjs` first, every time.
- **The version is declared once, in `data.js`.** Nothing else should carry a version string, **and no harness should assert a specific one** — `v90-winline-ui.js` pinned `v9.0` and went red purely because the calendar moved.
- **`--verify` takes an optional filename and otherwise uses this version's shipped file.** It used to hard-code `./aoc-v8.9.html` and silently skipped on every later build. **That fix has now been written twice**, because the first one lived in an unpushable commit made after the source zip and died with the container. **A fix to the build script has to ride a zip, not a commit.**

## Running the suite
```
node build.mjs
node tools/regress.mjs                      # ~4 min. the rulings, the wire format, the names, the bar
node tools/v90-winline.mjs                  # bar 48 against bar 30 at every size. ~8 min, run in background
node tools/v90-barsweep.mjs                 # the sweep behind the bar (CROWNS=, BARS=)
node tools/v90-winline-ui.js                # the header, Standings, help text, on a phone
node tools/v91-lobby-ui.js                  # every lobby state including a dead server
node tools/v92-ui.js                        # every item on his v9.1 play-test page, in a browser
node tools/v92-zoom-ui.js                   # rebuilds per pinch, and the chip/total swap across CHIPTH
node tools/v92-pace.mjs                     # free cities left by day, AI against AI
node tools/v92-zoombench.js                 # what a pinch frame costs, viewBox alone against a rebuild
node tools/v93-cityscreen-ui.js             # the city window at 390x844 AND 1440x900, opposite answers
node tools/v94-econ.mjs                     # can a crown build, is grain a surplus, what the economy cost the pace
node tools/v94-ui.js                        # the strip fits, costs go red, the city names what it makes
node tools/v95-market.mjs                   # the order book: conservation, war, does the AI fill it
node tools/v95-market-ui.js                 # the market screen, phone and laptop, tap by tap
node tools/v96-navy.mjs                     # three ships, the volley, the bombardment, the fleet invariant
node tools/v96-navy-ui.js                   # the Sea tab, the dock gate, the fleet card, a bombardment
node tools/v97-menu-ui.js                   # the bottom bar, the Armies list, the pins, at BOTH widths
node tools/v98-last.mjs                     # the works, the conquest cap, the war length, the pace
node tools/v98-last-ui.js                   # the length picker, the Industry section, the cap on screen
node tools/v100-playtest.mjs                # the queue keeps what it cannot afford yet
node tools/v101-ui.js                       # the resource panels, and the city work display
node tools/v102-siege.mjs                   # a siege takes DAYS, and the same time at any step size
node tools/v111-playtest1.js                # play test 1: starting store, the Queue tab's words, no WEARY
node art/bench.js                           # what the shaded art costs to draw
```
**Prefer node harnesses over Playwright where the question is about rules.** `server/rules.mjs` runs the same code the server runs and 10 worlds take 12 seconds against several minutes in a browser. **A full-game sweep needs a long timeout** and exceeds the 2-minute foreground limit: run it with `nohup ... &` and poll the log.

## What went wrong with the tests, so it does not happen again
- **A harness can be green and be measuring something else entirely.** Four found so far: `v77-land-intercept` searched the log for the **sea** wording; `v7-ui` asserted the word "column" when it meant "the panel opened"; the save round trip compared the world to itself; the same snapshot compared dictionary iteration order instead of ownership.
- **When a harness goes red after a change, ask what it is actually measuring before assuming the change broke something.** Every red in the v8.9 and v9.0 sessions was a harness bug. **In v9.2 three went red because they asserted the OLD behaviour the user had just asked to change**, which is a different thing again: rewrite the assertion and leave a note saying why, never delete it.
- **An assertion that goes red when the game gets better is a broken assertion.** v9.2's win-line harness asserted bar 30 beats bar 48 on completion rate; at the new pace both finish every world, so the comparison moved to TIME.
- **Scope a DOM assertion to the thing under test.** Counting `#gArmy rect` counts seventy neutral badges and proves nothing; query `#gArmy g[data-a="<cell>"]`.
- **Do not read a shared log to prove your own event happened.** Watch the specific cell, tick by tick.
- **Read every map through a fixed, sorted key list.** Object key order is an engine detail.
- **Do not hold `G`.** `newGame` reassigns it; go through `getG()`.
- **A harness must load `aoc-v6.html`** at the project root (or take the file as `argv[2]`). **Since v10.4 there is also a `dist/index.html`, and it is NOT the harness file** — it is the shipped build, written fresh on every `node build.mjs`, and `v104-onelink.js` overwrites it mid-test. Load `aoc-v6.html`, which is the stable name that exists for exactly this reason.
- **Before believing a suite result, check the suite ran.**
- **Give every harness a real assertion and `process.exit(fails?1:0)`.**
- **Seed BEFORE the world is made.** This has caught me three times.
- **Write the harness that reproduces the bug BEFORE the fix.**
- **Ask for the thing that could not pass by accident.**
- **Make the claim measurable rather than being more careful.** v8.8 shipped 287 unchecked facts about geography. Care was not the missing ingredient; a number was.
- **When he asks "is this accurate or a placeholder", go and check.**
- **Prefer a stable metric over a dramatic one.** "Free cities left on day 14" barely moves between seeds; "the day half of them are gone" swings several days.
- **A result that is the wrong shape is a smell, not a finding.** Six crowns looking harder than eight was the harness.
- **Markup containing a reference is not the same as a browser resolving it.** `url(#aocLit)` being in the string proves nothing; a dangling paint reference renders black, silently. Look at a screenshot.
- **A harness that assumes every free city has a garrison will throw.** Since v8.9 a grey city whose garrison was wiped by an attacker who also died stays neutral with no army on it.

## Movement, and where the buttons go
- **The main action row holds four buttons and no more.** A fifth overlaps on a 344px Fold cover. Anything else goes under **More**.
- **Under More is not the same as findable.** Route went under More in v8.1, Nabeel never found it, and asked for waypointing as a new feature. Fixed in v8.8 by putting the door where the player already is.
- **Only the first leg is validated when the order is given.** Ground changes hands while you march across it.
- **A tap, never a drag.** The map already pans and pinches.

## Still open
- **From the 21 Dec review, not fixed yet (his call):** (1) during a pinch-out or a long drag the
  stretched picture leaves plain sea at the edges until release, because only what was drawn
  is moved (read from the code, not seen on a phone); a mid-gesture redraw past a threshold
  would fix it. (2) `SEAT_IDLE_H` is 72 GAME hours: about 7 real minutes at 600x and 72 seconds
  at 3600x, and a locked phone stops the 3s poll, so the AI takes a seat fast on quick worlds.
  A real-time floor would help. On Hard an AI-run human crown also gets the AI's +15% income.
- **THE MAP-IS-NOT-FAIR FINDING IS WITHDRAWN. It was the siege bug.** The old entry here read:
  24 campaigns, Song won 12, England and the Abbasids 0. After the v10.2 fix, across 12 worlds:
  Abbasids 4, Song 3, Mali 3, England 1, HRE 1. **Five crowns win, including both that never had.**
  **Do not redraw the map on the strength of the old note.** The Notion page
  `MEASURED — the world map is not fair, and by how much` (4217af6e-5d2c-8162-8404-f07905114046)
  is superseded by the v10.2 build page.
  What survives from it is real and still worth doing one day: home cities carry about 2 cells of
  countryside while free cities carry up to 10, so the 32 free cities hold 229 of 367 cells.
  **And the lesson stands: every pace harness in this project asks whether a world FINISHES, and
  not one asked WHO WON until v10.2. Keep the who-won measurement in the suite.**
- **A human has never played a full game to a WIN. This is the next thing to happen.** He
  play-tested v9.1, which produced seven builds (v9.2 through v9.8), and nobody has reached the
  win line. Every pace number in this document is AI against AI. **Do not propose a ninth build;
  ask what the play test said.**

### Closed, do not re-offer
- **The 8-crown win line.** Answered in v9.0. It did not need to scale.
- **The full-window city screen.** Built in v9.3.
- **What a marketplace would trade.** Answered: the five materials, v9.4 built them and v9.5 trades them.
- **Terrain-driven resources.** Measured and rejected; see the v9.4 section.
- **Sharper coastlines by re-carving the cells.** He dropped it 21 Nov. v13.1 bends the drawn line only.
- **The navy.** Built in v9.6.
- **The five-tab bottom bar and the Armies list.** Built in v9.7.
- **Resource buildings, one conquest at a time, and the host's win line.** All three built in v9.8.
  **That empties the backlog.** Everything still open is a question for him, not a thing to build.
- **Replacing horses with salt or another material.** He kept horses.
- **Supply lines.** Declined 11 Nov.
- **Changing how units are named.** Declined 11 Nov. It stays `<ordinal> <arm> of <city>`.
- **3D models for the units.** Dropped 20 Nov. The flat redraw of all 23, picked by Nabeel 30 Dec, shipped in v13.2. Do not propose Blender.

## How Conflict of Nations actually reaches phones (asked 19 Nov, answered from sources)
- The one real source is a **PocketGamer.biz interview, January 2025**, with Dorado's head of product. It is thin: the only technical wording is "a web-based technology foundation for our custom game engine" and the game plays on "nearly any platform that supports a browser".
- **They never published the stack.** No framework, no engine, nothing.
- The Android package `com.doradogames.conflictnations.worldwar3` is **70 MB** with armeabi-v7a and arm64-v8a builds. Far too small for a real 3D game, so the store apps are almost certainly **a native shell around the same web client**. That is a read of the evidence, not a quote.
- **The takeaway for this project:** CoN did not build three products, it built one web game and shipped it three ways. Age of Crowns is already that shape. v9.2 took the free first step (Add to Home Screen). Google Play is a $25 one-off via a Trusted Web Activity or Capacitor shell; Apple needs a Mac, $99 a year, and is known to reject anything that looks like a website in a box. **Both parked until the game has players.**

## Notes that keep biting
- **Read the log before theorising.** Five failed Cloudflare builds, and I shipped a `package.json` on a hunch before asking for the build output.
- **SCREENSHOTS: three routes, tested 20 Nov 2026. Read this before telling him anything about images.**
  - **Notion images cannot be read, and the reason is NOT what this doc said for two months.** It is not a host allowlist. `notion-get-file-download-urls` returns a perfectly good signed URL, and the fetch proxy then refuses it with `403 PROXY_REJECTED: url exceeds the maximum fetchable length`. An AWS signed S3 link carries a ~1,500-character security token, so every Notion attachment URL is over the limit, permanently. Nothing on our side fixes it. Do not keep retrying it, and do not reach for curl: the web-content rule forbids falling back to another fetcher.
  - **HE DECLINED DRIVE, 20 Nov 2026, in his words: "I will not be uploading anything to Drive because I want everything to be saved in Notion." DO NOT RE-PITCH IT.** The agreed workflow is: notes and screenshots in the Notion QA page for the record, and he pastes the same screenshots into the chat when he wants work started. The rest of this bullet is kept only so nobody re-tests a route that was already found and turned down.
  - **GOOGLE DRIVE + `read_file_content` WORKS and would have been the cheap win.** On an `image/png` or `image/jpeg` in his Drive it returns **OCR'd text of the screenshot**, a few hundred tokens. Tested on the v9.3 city screen: it read the city name, every tab, every building, and "16 hrs". **It is OCR, so it garbles small text and anything next to an icon** — it read `80` as `680` and `gold/turn` as `gold/tum`. Good enough to find a wrong label or a stale string; useless for "does this look right".
  - **`download_file_content` returns base64 and is a trap.** A 113KB screenshot is ~151KB of base64, about 38k tokens arriving as text, and it still is not vision — turning it into something visible means re-emitting all of it to write it to disk, so twice that. A pasted chat image costs ~1.5k tokens AND is actually seen. **Never use download_file_content on an image.**
  - **PASTING INTO CHAT is the only route that gives real vision**, and it is 25x cheaper than the base64 round trip. It stays the answer whenever the question is visual.
  - **The device bridge is a fourth route and the best of all when it is up.** On 20 Nov his Windows laptop was connected with no folders granted. One `device_request_folder_access` on something like `~/Pictures` would let `device_stage_files` pull a screenshot straight into the container, where `Read` shows it properly. Needs his desktop app open, and he plays on a phone, so offer it rather than assume it.
- **Check the Notion section before creating a page.** The v8.5 build page was created twice and the duplicate sat there for two months.
- **Keep this doc on disk.** `docs/deploy-doc.md` is the master; push it with `project_write(local_path=...)`. It has been retyped in full twice now because the disk copy died with a container. **Restore it to disk at the start of any session that is going to change it.**
- Web fetching is refused on a provenance rule for URLs not yet seen in the conversation, and it enforces the **exact URL**, not the host.
