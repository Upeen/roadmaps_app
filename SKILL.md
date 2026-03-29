---
name: roadmaps-project
description: Use when editing roadmap content in `data/*.js`, changing the active Express/WebSocket app in `server.js` or `public/index.html`, or deciding whether work belongs in the active app or the unused `vite-project/` scaffold.
---

# Roadmaps Project

Live roadmap browser using:

- `server.js`: active backend, API, WebSocket, file watching
- `data/*.js`: roadmap source files
- `public/index.html`: active frontend
- `vite-project/`: scaffold only, do not touch unless requested

## Fast Routing

- Content change: edit `data/*.js` only
- App behavior/UI: edit `server.js` and/or `public/index.html`
- Schema change: update all affected `data/*.js`, then `server.js`, then UI

## Hard Boundaries

- Do not edit `vite-project/` unless explicitly requested
- Do not mix unrelated content and app changes
- Do not hardcode derived fields like `totalTopics` or `levels`

## Token Rules

- Prefer diff-sized edits
- Read only the file(s) needed
- Do not resend full roadmap files unless necessary
- Keep explanations short and output-focused

## Roadmap Contract

Each roadmap exports `module.exports = { ... }`.

Required:

- `id`
- `label`
- `icon`
- `category`
- `subtitle`
- `duration`
- `color`
- `colorRgb`
- `description`
- `phases`

Optional but supported:

- `overview`
- `prerequisites`
- `toolbox`
- `focusAreas`
- `jobRoles`
- `spotlightTopics`
- `phasePreview`
- `image`

Each phase should include:

- `id`
- `title`
- `level`
- `topics`

Examples now present in the catalog include Snowflake, Google BigQuery, and Apache Hive.

## Current Catalog Focus

Prefer data-domain roadmaps only:

- `DATA SCIENCE`
- `BIG DATA`
- `DATA ENGINEERING`
- `BI & ANALYTICS`
- `AI & ML`

## Validation

Minimal checks:

```powershell
node --check .\server.js
Get-ChildItem .\data\*.js | ForEach-Object { node --check $_.FullName }
```

Runtime check if needed:

```powershell
node .\server.js
```

Then verify:

- home cards render
- target roadmap opens
- hot reload still works

## Performance Guidance

- Keep backend changes incremental
- Prefer small UI patches over full rewrites
- Reuse server-side normalization for shared metadata
- Favor generated metadata/images over large static assets when possible
