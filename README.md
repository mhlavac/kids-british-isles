# British Isles Geography Game

[![Deploy to GitHub Pages](https://github.com/mhlavac/kids-british-isles/actions/workflows/deploy.yml/badge.svg)](https://github.com/mhlavac/kids-british-isles/actions/workflows/deploy.yml)

An interactive educational web application that helps users learn the locations and names of countries and cities in the British Isles.

## 🎮 Play Online

**Live Demo:** [https://mhlavac.github.io/kids-british-isles/](https://mhlavac.github.io/kids-british-isles/)

## 🎯 Game Modes

- **Mode 1 (Click the Map)**: Find specific locations by clicking on the map
- **Mode 2 (Type the Name)**: Click any location and type its name

## 🚀 Features

- Interactive SVG map of the British Isles
- 5 countries: England, Scotland, Wales, Northern Ireland, Republic of Ireland
- 5 capital cities: London, Edinburgh, Cardiff, Belfast, Dublin
- Score tracking and progress monitoring
- Visual feedback with animations
- Responsive design

## 🛠️ Tech Stack

- **Vanilla JavaScript** - No frameworks
- **Vanilla CSS** - Inline styles
- **Vite** - Development server and build tool
- **SVG** - Interactive map

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

This project automatically deploys to GitHub Pages when changes are pushed to the `main` branch.

The deployment pipeline:
1. Builds the Vite project
2. Deploys to GitHub Pages
3. Site is live at: https://mhlavac.github.io/kids-british-isles/

## 📝 Project Structure

```
kids-british-isles/
├── index.html              # Main application (HTML + CSS + JS)
├── British_Islands.svg     # Interactive map
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies and scripts
├── CLAUDE.md               # Development guide for Claude Code
└── .github/workflows/      # CI/CD deployment pipeline
    └── deploy.yml
```

## 📖 Documentation

See [CLAUDE.md](./CLAUDE.md) for detailed development documentation and architecture overview.

## 📄 License

MIT - See [LICENSE](./LICENSE) for details. Feel free to use this project in any way you'd like!
