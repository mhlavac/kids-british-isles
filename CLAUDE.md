# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a British Isles Geography Game - an interactive educational web application that helps users learn the locations and names of countries and cities in the British Isles. The game features two play modes:

- **Mode 1 (Click the Map)**: User is asked to find a specific location by clicking on the map
- **Mode 2 (Type the Name)**: User clicks any location on the map and types its name

## Tech Stack

- **Vanilla JavaScript** - No frameworks, all game logic in inline `<script>` tag
- **Vanilla CSS** - Inline styles in `<style>` tag
- **Vite** - Development server and build tool
- **SVG Map** - Interactive map using `British_Islands.svg` with clickable regions

## Development Commands

```bash
# Start development server (default: http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture

### Single-File Application

The entire application is contained in `index.html` (920+ lines):
- Lines 1-393: Embedded CSS styles
- Lines 394-499: HTML structure with dual game modes
- Lines 501-920: JavaScript game logic

### Core Data Structure

**locations array** (lines 503-514): Defines all interactive map elements
- 5 countries (England, Scotland, Wales, Northern Ireland, Republic of Ireland)
- 5 capital cities (London, Edinburgh, Cardiff, Belfast, Dublin)
- Each location has: `id`, `name`, `type` (country/city), `svgId` (links to SVG path), and optional `x`/`y` coordinates for city markers

**gameState object** (lines 517-534): Tracks state for both game modes independently
- `remaining`: Array of location IDs not yet completed
- `completed`: Array of successfully identified locations
- `current`: Currently active question (location ID)
- `attempts`: Current question attempt count (max 3)
- `correctCount` / `incorrectCount`: Score tracking

### Key Functions

**SVG Loading & Setup** (lines 557-634):
- `loadSVG()`: Fetches and parses `British_Islands.svg`, creates two independent SVG instances for each game mode
- `addCityMarkers()`: Dynamically adds circular markers to SVG for cities (since cities aren't in the base SVG)
- `setupMode1Handlers()` / `setupMode2Handlers()`: Attach click event listeners to all map elements

**Game Flow** (lines 856-886):
- `startGame(mode)`: Initializes/resets game state, clears UI, starts first question
- `nextQuestion(mode)`: Randomly selects next location from remaining set
- `endGame(mode)`: Shows final score screen with percentage calculation

**Answer Handling**:
- Mode 1 (lines 636-662): `handleMode1Click()` - Validates clicked region against expected location
- Mode 2 (lines 664-711): `handleMode2Click()` + `handleMode2Submit()` - Two-step process: click selects location, typing validates answer

**Visual Feedback** (lines 713-789):
- `markCompleted()`: Marks locations green when correctly identified
- `highlightLocation()`: Yellow highlight for hints after 3 failed attempts
- CSS animations: `.error` (shake), `.highlight` (pulse), `.selected` (blue for Mode 2)

### SVG Integration

The game relies on specific SVG path IDs in `British_Islands.svg`:
- Countries: `path2408` (England), `path26828` (Scotland), `path26826` (Wales), `path2494` (Northern Ireland), `path4750` (Republic of Ireland)
- Cities are rendered as programmatically-added `<circle>` elements with their own IDs

**Important**: Any changes to the locations array must match the SVG structure. If SVG paths are renamed, update the `svgId` fields accordingly.

## Development Notes

### Modifying Locations

To add/remove/modify locations:
1. Update the `locations` array (lines 503-514)
2. For countries: Ensure the `svgId` matches the SVG path ID
3. For cities: Set approximate `x`/`y` coordinates (viewBox is 607.8526 × 741.78455)
4. Both game modes automatically adapt to the locations array

### Styling Map Elements

CSS selectors for SVG elements (lines 109-177):
- `#map-svg path` / `#map-svg-mode2 path`: Base country styles
- `.city-marker`: Circle markers for cities
- State classes: `.completed` (green), `.error` (shake animation), `.highlight` (yellow pulse), `.selected` (blue)

### Game Behavior Customization

- **Max attempts**: Currently 3 (line 432, 480). After 3 wrong answers, the correct answer is revealed
- **Progress calculation**: Lines 797-799, based on completed locations vs total
- **Answer validation**: Case-insensitive exact match (line 700 for Mode 2)
