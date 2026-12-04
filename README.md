# BYTEPATH — Developer Learning LMS

A React + TypeScript + Tailwind CSS implementation of the **BYTEPATH** developer-first Learning Management System (LMS) built from the *Developer Command Dark* UI/UX design system.

## Features & Pages

- **Overview (`/overview`)** — Developer command dashboard with daily goal progress ring, streak tracker, KPI cards, active session resume card, roadmap progress bar, weekly activity chart, and recommended tracks.
- **Explore Courses (`/explore-courses`)** — Full Stack Web Development track hero, telemetry card, sticky curriculum tabs, rubric badges, filters, and Top 10 curated playlists with side-by-side comparison.
- **My Learning (`/my-learning`)** — Interactive 70/30 split video learning workspace with scrub bar, speed/autoplay controls, lesson completion tracking, timestamped Markdown notes, overview resources, Q&A discussion, and sequential lesson list.
- **My Roadmaps (`/my-roadmaps`)** — Multi-track interactive learning roadmap (`Full Stack Web`, `AI & Machine Learning`, `DevOps & Cloud Native`) with stage spine, milestone checklist, and skill competency bars.
- **Top Playlists (`/top-playlists`)** — Filterable editorial playlist directory across domains, difficulty, duration, and language, plus playlist comparison drawer.
- **Recommendations (`/recommendations`)** — Personalized Next Best Step hero, active roadmap matches, watch-history suggestions, and trending tracks.
- **My Notes (`/my-notes`)** — Split-pane Markdown notes manager with search, course/type filters, auto-save editing, code snippet copy, and note creation/deletion.
- **Bookmarks (`/bookmarks`)** — Saved playlists, courses, and videos with live search, category filtering, and bookmark removal.
- **Learning History (`/learning-history`)** — Chronological activity timeline grouped by Today, Yesterday, and Earlier This Week with type/date filters.
- **Achievements (`/achievements`)** — Daily focus target, streak/hour/playlist stats, unlocked achievement cards, and upcoming milestone progress bars.
- **Settings (`/settings`)** — Daily study target presets/custom input, language selection, notification switches, theme selector, and profile persistence.
- **Help & Support (`/help-support`)** — Searchable quick-start guides, expandable FAQ accordion, keyboard shortcuts table, and support ticket submission form.
- **User Profile (`/profile`)** — Developer identity card, skill level & interests, active roadmap summary, 30-day statistics, and profile edit modal.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v3** (custom *Developer Command Dark* tokens)
- **React Router v7**
- **Space Grotesk**, **Inter**, and **Material Symbols Outlined**

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
