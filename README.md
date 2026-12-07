# Soundfy

A responsive single-page application for searching and listening to music, built with React. Search for tracks, sort and filter results and play music with a player that remembers your last played track and volume.

**Live demo:** https://soundfy-s84.vercel.app

## Features

- Live search by title, artist or album with a 300 ms debounce
- Pagination with prev / next buttons
- Sorting by popular or recent
- Genre filter: Pop, Rock, Alternative, Hip-Hop/Rap, Electronic, Classical, Jazz, Lo-Fi
- Audio player that remembers last track and volume using local storage
- Recommended section with 5 random tracks
- Caching for same search requests
- Error boundary for unexpected errors and not found page
- Responsive layout: burger menu on mobile, sidebar on desktop
- Fallbacks for missing track covers

## Tech Stack

React 19 · TypeScript · Redux Toolkit · React Router · Vite · Axios · SCSS Modules · react-h5-audio-player · Audius API · Husky · Lint-staged · Commitlint

## Development

This project uses Gitflow branching model with branches: **main**, **dev**, **feature/** and **release/**. Husky runs lint-staged (ESLint + Prettier) before each commit and commitlint to check the commit message. Commits follow Conventional Commits

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### Installation

```bash
git clone https://github.com/ytraddan/soundfy.git
cd soundfy
npm install
```

### Development server

```bash
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
assets/          # Icons and images
components/      # Reusable UI components
constants/       # API config, routes, localStorage keys
hooks/           # Custom hooks
pages/           # Home and NotFound pages
routes/          # Router configuration
services/        # Audius API requests
store/           # Redux store, player slice
styles/          # Global styles, variables and mixins
types/           # TypeScript types
utils/           # Helper functions
```
