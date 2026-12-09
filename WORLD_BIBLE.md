# Dungeon Crawler - World Bible

Last updated: 2026-12-09. Items marked "proposed" are suggestions that the user has not yet confirmed.

## Core design rules

A first-person, action-combat fantasy RPG that plays fully solo or as a semi-MMO, built on gear score, builds and a world where every place exists for a reason.

**Game**
- First-person, action-based combat. Stats matter a lot, but stats alone never make you undefeatable.
- Single player and online share the same stats. Official servers hold the authoritative stats and loot; solo play can stay offline.
- Cities, towns and dungeons are instanced, so multiplayer feels alive.
- Dungeons spawn randomly across the open world. Rare and unique monsters appear in both the open world and dungeons.
- Open-world areas have level brackets. Dungeons run 5 to 10 levels above their zone.
- No pay to win. Cosmetics (the tailor) are the safe place for any future income.

**World rules**
1. Every settlement exists for a reason: safety, profit or resources.
2. Danger rises toward profit. The best loot sits in the most dangerous places, and a danger can be close to a town while still hard to reach.
3. Each zone produces different materials. Special items need materials the player brings in.
4. NPCs do not trade between towns and nothing is simulated. Each town simply has its own stock.
5. Supply and demand come from formulas. Gear above a zone's level has low demand there, so a town only sells what its area needs.
6. Zones unlock each other through key items (for example, a light item from the swamp opens a dark dungeon in the starter area). Gates are used on optional or special content, never as a wall on the main path.

**Co-op rules**
- No level scaling. A level 50 can one-shot level 20 enemies.
- Rewards follow the dungeon: drops are level-tied, and XP falls off sharply for a big level gap.
- Gear has level requirements.
- XP and loot need a minimum contribution.
- The weak face real danger in higher-level dungeons, so a protector has to play carefully.

## Peoples

Five peoples, each shaped by where it lives. Humans dominate most towns, with a few towns where another people leads and two single-people exceptions.

| People | Home | Lore |
| --- | --- | --- |
| Humans | Everywhere | The only people not tied to one region's mood, so they live anywhere and form the majority in mixed towns. They arrived last and adapt to everything. |
| Orrundi | Hills | Hill smiths who believe a weapon should outlive its maker. They bury master smiths with their best work, then dig it back up a generation later and re-forge it, so every weapon carries a family's history. |
| Wethrin | Swamp | Lantern-bearers: in the swamp, light lies. Each family's flame is an heirloom. They speak softly because the swamp listens, and they are the best guides across dangerous regions, which makes them valued and a little feared. |
| Hartwyn | Forest | Antlered folk whose antlers gain a ring for every year lived. Many carve great deeds into them, so their history is worn on their heads. The dead's antlers hang in the town hall as a record of everyone who lived there. |
| Thallow | Bright valley | Long-lived people who cannot leave their valley without fading. They trade only at its border and see humans as fleeting. Lonely and a little tragic. |

Name status: the people and town names were searched against other games, books and settings and no match was found for Orrundi, Wethrin, Thallow, Quillowen, Orrundeth, Gannock Quay, Sullowmere or Dolmarrec. Hartwyn is a respelling of a real medieval given name, so it may read as a person's name. Ellowreth, the Hartwyn town's name, also returned no match.

## Settlements and zones

Seven settlements to start, ordered as the main progression path from the starter town to the capital, with side branches (assumed, not yet confirmed). More settlements and villages can be added later.

| Zone | Settlement and people | Why people live here | Dungeon and material feel | Stage |
| --- | --- | --- | --- | --- |
| Quillowen Vale | Quillowen: humans, with Thallow traders | Safe and fertile, trades with the valley | Small caves, easy monsters, basic materials | Starter |
| Hartwyn Wilds | Ellowreth: Hartwyn only | Timber, game, rare herbs | Overgrown ruins, beast and leather materials | Early |
| Orrundeth Hills | Orrundeth: Orrundi, with human merchants | Ore deposits and mines. Danger sits close to town and is hard to reach, but pays well | Caverns rich in ore and metal for smithing | Early to mid |
| Gannock Coast | Gannock Quay: mixed, human-led | Trade, harbour, smuggling | Sea caves and wrecks, salvage and trade goods | Mid |
| Sullowmere Mire | Sullowmere: Wethrin, with human visitors | Valuable reagents, safe paths only the Wethrin know | Sunken places, alchemy and poison materials, scary lighting. Source of lighting items | Mid to late |
| Dolmarrec Heartlands | Dolmarrec: mixed capital | Wealth and the top guild | A safe patrolled ring, then a sharp jump in danger and the best loot | Late |
| Thallow Valley | Thallow only | Their home, a bright refuge | Not a hunting zone: a visit-only special place with unique quests. No guild outpost | Special |

**World map**

The live layout is in `data/world/world_map.json` and is edited hands-on in the map editor (`tools/map-editor`).
- Size: 9 by 9 km (81 square km), the user's decision. About 35 minutes running corner to corner at a guessed run speed.
- Dolmarrec, the capital, sits in the centre of the world as the hub everyone passes through (user decision). A patrolled safe ring surrounds it.
- Danger by direction (user decision): the south, where players arrive, is safer; the east and west sides are medium; north of the capital is the most dangerous.
- The starting town, Quillowen, sits a little inland south of the capital, not in a corner (user decision). Hartwyn Wilds lies south-west, and the Thallow Valley is a walled pocket to the south-east, reached by a border pass from Quillowen.
- Sides (proposed): Orrundeth Hills to the west, Gannock Coast to the east. North (proposed): Sullowmere Mire in the north-west and a late zone, the **Skelvarn Heights**, with an outpost.
- The outer edge of the whole world is a frontier ring to explore (user decision), named **the Fraymarch**, the frayed edge of the known lands. The user left naming to Claude. No match was found in other games or books for Fraymarch or Skelvarn.
- The editor map is only a skeleton. The real map is roughly round, not square, and zone borders are natural and irregular, never straight lines (user decision). Its danger follows the same rule: milder in the south, medium on the sides, deadliest in the north (endgame).
- Beyond the ring: mountains north, west and south, sea to the east.
- Danger is a 0 to 10 placeholder per zone until level ranges are decided, plus hotspots: Orrundeth's deep mines (close to town, hard to reach), a wreck reef off Gannock, ruins on the southern outskirts, and the deadliest ground in the far north.

**Town mix**
- Mostly human with other peoples present: Quillowen, Gannock Quay, Dolmarrec.
- Led by another people: Orrundeth (Orrundi), Sullowmere (Wethrin).
- Single-people exceptions: the Hartwyn forest town and the Thallow valley.

**The Hartwyn town.** Outsiders may not stay overnight, because the hall of antlers is sacred and the elder trees are guarded. Humans and others trade at a daytime market at the edge and leave by dusk. The guild lodge sits just outside the gate, which keeps the town Hartwyn-only while giving it a guild outpost. Specialty: a bowyer and leatherworker.

## Town facilities

Every town has the same base set, plus one specialty. More base facilities may be added later.

**Base set**
- Adventurers Guild outpost, with the appraiser inside it. Every settlement has one except the Thallow valley.
- Blacksmith
- Armorer
- Inn
- Tailor, for cosmetics
- Trade square, where players trade with each other

**Specialties** (proposed)
- Ellowreth (Hartwyn town): bowyer and leatherworker
- Orrundeth: master forge
- Sullowmere: alchemist
- Gannock Quay: black market
- Dolmarrec: rank hall
- Quillowen and the Thallow valley: to be decided

The tailor is the cosmetic outlet. It is designed so it never touches power, which keeps the game clear of pay to win.

## Systems notes

The whole game runs on formulas, so balance is set by math first and tuned by playtesting.

**Gear and balance**
- Items are generated from a power budget set by level and tier, spent on stats by weight. Items of one level have equal total power but different shapes by class (for example assassin, berserker, ranger).
- Gear score is a weighted sum of an item's stats, so a high score means a stronger item.
- Enhancements follow a curve of rising cost and diminishing returns.
- Items are generated into a data file by script, then fights between builds are simulated to catch outliers. Playtesting then tunes the formulas.
- Gear score is hidden until an item is appraised at the guild. The loop is: prepare gear for a dungeon, run it, bring the spoils back, appraise.
- Bosses are a gear check by design. Level 1 gear dealing 1 damage to a 100,000 health boss that kills in one hit is intended. Low stats also mean no speed to dodge.

**Ranks and renown**
- Ranks run from a bottom tier up to a top tier (F to SSS is the working example). Ranks gate dungeons and special events.
- Renown is both a stat and a currency, with math-based benefits.
- Dungeons and bosses give some renown, but that is not the main source, since they already pay in money and loot. Other sources are still to be designed.

**Dungeon spawning**
- A rules system per zone: spawn rate, maximum number of dungeons at once, how long each lasts, and a rarity table.
- Dungeons and bosses fall under the same level and balance rules as the open world, with their own boss discussion later.

**Economy**
- Town stock and prices come from formulas based on each zone's level and demand, with no live player-driven prices at first. A money system is still to be designed.

## Art direction

Stylized and not organic. The look is inspired by Deadlock in its art approach only, with no characters or designs taken from it, so the world is recognisably its own.

- Bold readable silhouettes, hand-painted style textures, slightly exaggerated proportions, strong colour and light (proposed shape language, to be refined).
- Assets are made in Blender by script and exported into the game, with the build done in Claude Code.
- Weapons, armor and props are generated from parameters, so hundreds of consistent variants can be produced.
- The user's taste on Deadlock's look is still to be gathered, ideally by a short screen recording of moments they like. The style is to be worked out hands-on in Blender as the work goes.

## Combat and animation

Because the game is multiplayer, other players see a character's full body, so full-body animation matters.

**Animation sets**
- Two sets per character: first-person arms and weapon, and the full body.
- One shared skeleton for every humanoid people, with proportions varying per people and antlers as attachments (proposed). An animation made once then works on all of them.
- Armor and cosmetics are parts skinned to that same skeleton (proposed).
- The upper and lower body are separate, so one walk cycle works under every weapon (proposed).
- A minimum set to start (proposed): idle, walk, run, strafe, jump, dodge, block, hit reaction, death, and a few attacks per weapon type.

**Choosing an attack**
- The animation is picked from weapon type, skill used and position in the combo. It does not need a unique set per item.
- Combos chain attacks on repeated clicks and reset after a pause. The user's example is three slashes and then a stab on the fourth click.

**Variation**
- Each attack varies slightly through small procedural offsets, such as arc, angle, speed and wind-up.
- Situation-based details are layered on top, such as slash angle following the enemy's height and direction, a lunge when attacking while running, and a tighter swing in confined spaces.
- The variation is cosmetic only and small enough to look believable. Hit timing, hitboxes and damage are not affected, so a standard block always blocks the attack.
- In multiplayer the variation comes from a seed built from information every player already has, such as the player and the attack count, so all players see the same variation without extra network data.

## Parked and open

**Parked for later**
- World history and lore for why the world is as it is. A fallen empire, regions living in dead ages, and a dead giant or world tree were all considered and set aside.
- The magic source and how magic works in the world. Swords carry some form of magic, and magic is meant to be a big part of the game.
- Villages, to be worked in carefully.

**Still to decide**
- The money system.
- Number of levels and tiers, decided after the map is set.
- Level range of each zone.
- Class list and first-person class balance (the user has ideas for this).
- Other ways to earn renown beyond dungeons and bosses.
- Names for the ranks, if the F-to-SSS example is replaced.
- A specialty facility for Quillowen and for the Thallow valley, and a name for the Thallow settlement.
- Whether the zones follow a main path with side branches (assumed) or a loose ring.
