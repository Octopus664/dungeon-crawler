# Dungeon Crawler

A first-person, action-combat fantasy RPG that plays solo or as a semi-MMO: open world, randomly spawning dungeons, gear score and builds, no pay to win. The game is in early design. The design decisions so far are in `WORLD_BIBLE.md`. Read it first, and keep it up to date as decisions are made.

## About the person you are working with
- Not a programmer. Does not read code or technical numbers. Make the technical calls yourself, explain results in plain language, and let him judge the result in the game and give feedback.
- Prefers to give feedback as screen recordings. Only ask for a screenshot if a video truly cannot show it.
- For private playtests, give a hosted link. Do not hand over zip files that need extracting.

## Rules for every game version
- Every game version is committed to GitHub, and the previous version stays available for rollback (tag each version).
- Save progress often with commits, so work can resume if usage runs out.

## Current direction
- Art: stylized, not organic or realistic. Inspired by Deadlock's art approach only, never copying its characters or designs. Assets are made in Blender by script and exported into the game.
- Combat is action-based and first person. Single player and online share the same stats.
- The skeleton world map editor exists: run `node tools/map-editor/server.js` and open http://localhost:5178 in the browser pane. It saves to `data/world/world_map.json`. Next step: refine the layout together with the user, then decide level ranges per zone.
- Planned engine: Godot 4 (free, strong 3D, imports Blender files, can export a browser build for hosted playtests). Not set up yet.
- GitHub repo: Octopus664/dungeon-crawler (private).
