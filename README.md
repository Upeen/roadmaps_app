# 🗺️ Dev Roadmaps — Live Hot-Reload

A fully dynamic roadmap website for SQL, Python, Excel (and any language you add).
Edit a data file → UI updates instantly via WebSocket. No page refresh needed.

---

## 📁 Project Structure

```
roadmap-app/
├── server.js           ← Node.js Express + WebSocket server
├── package.json
├── data/
│   ├── sql.js          ← SQL roadmap data  (EDIT THIS to update UI)
│   ├── python.js       ← Python roadmap data
│   └── excel.js        ← Excel roadmap data
└── public/
    ├── index.html      ← Main HTML shell
    ├── css/
    │   └── style.css   ← All styles + animations
    └── js/
        └── app.js      ← Client-side logic, WebSocket, particles
```

---

## 🚀 Setup & Run

```bash
# Install dependencies
npm install

# Start the server
npm start
# or
node server.js
```

Open **http://localhost:3000** in your browser.

---

## ⚡ How Hot-Reload Works

1. Server watches all files in `/data/` using **chokidar**
2. On any file change (save), server reloads the module (clears require cache)
3. Server broadcasts new data via **WebSocket** to all connected browsers
4. Browser receives the update and **re-renders the UI instantly**
5. A flash animation and toast notification confirm the update

---

## ➕ Adding a New Language

Create a new file in `/data/`, e.g. `data/powerbi.js`:

```js
module.exports = {
  id: "powerbi",
  label: "Power BI",
  icon: "◉",
  subtitle: "Business Intelligence",
  duration: "~6 weeks",
  color: "#f2c811",          // accent color (hex)
  colorRgb: "242,200,17",    // same color as R,G,B
  description: "Microsoft's leading BI and data visualization platform.",
  phases: [
    {
      id: 1,
      title: "Getting Started",
      level: "BEGINNER",      // BEGINNER | INTERMEDIATE | ADVANCED | EXPERT
      topics: ["Installing Power BI", "Interface Overview", "Connecting Data Sources"]
    },
    // ... more phases
  ]
};
```

Save the file → the new tab appears in the browser automatically.

---

## ✏️ Editing an Existing Roadmap

Open any file in `/data/` and change:
- Phase titles
- Topics (add/remove items in the array)
- Level badges
- Color, icon, description

Hit **Save** → changes appear in the browser within ~0.5 seconds.

---

## 🎨 Features

- **Particle canvas background** — animated with accent color per language
- **WebSocket live reload** — edit data → see changes instantly
- **Per-language theming** — color, glow, particles all update on tab switch
- **Smooth animations** — stagger reveals, spring physics, shimmer effects
- **Search** — filters topics across all phases in real-time
- **Level filter** — BEGINNER / INTERMEDIATE / ADVANCED / EXPERT
- **Progress tracker** — tracks explored phases
- **Expand / Collapse all** — keyboard-friendly
- **Noise texture + grain** — immersive depth
- **Responsive** — works on mobile

---

## 🛠️ Tech Stack

| Layer    | Technology |
|----------|-----------|
| Server   | Node.js + Express |
| Realtime | WebSocket (ws) |
| Watching | chokidar |
| Frontend | Vanilla JS + CSS animations |
| Fonts    | Clash Display + JetBrains Mono |
| Canvas   | HTML5 Canvas (particle system) |

---

## Publish to GitHub

Use these commands from the project folder to publish this app to GitHub:

```bash
cd Roadmaps
git init
git branch -M main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/roadmaps_app.git
git push -u origin main
```

If the remote already exists and you want to update it:

```bash
git remote set-url origin https://github.com/YOUR_GITHUB_USERNAME/roadmaps_app.git
git push -u origin main
```

For this project, the remote used was:

```bash
https://github.com/Upeen/roadmaps_app.git
```
