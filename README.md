# Dungeon Crawler

A first-person, action-combat fantasy RPG that plays solo or as a semi-MMO. Early design stage.

## Where things live

| Folder | What is in it |
| --- | --- |
| `WORLD_BIBLE.md` | Every design decision so far. Read this first. |
| `data/world/` | Game data the engine will read, starting with `world_map.json` (zones, settlements, roads, hotspots). |
| `tools/map-editor/` | The hands-on skeleton map editor. |
| `art/blender/` | Blender scripts that generate stylized assets (empty for now). |
| `game/` | The game itself, once the first playable prototype starts (empty for now). |
| `docs/` | Longer design notes that outgrow the world bible. |

## Running the map editor

```
node tools/map-editor/server.js
```

Then open http://localhost:5178. Drag towns, hotspots and zone corners, and press Save (or Ctrl+S) to write `data/world/world_map.json`.

## Versions

Every playable or reviewable version is tagged (`v0.1-...`, `v0.2-...`) so any earlier one can be restored.
