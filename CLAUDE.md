# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run generate     # Static site generation
npm run preview      # Preview production build
npm run postinstall  # Run nuxt prepare (auto-run after npm install)
```

There is no test runner configured in this project.

## Architecture

This is a **Nuxt 4 + Vue 3 + TypeScript** application. Key architectural points:

### Route Registration
Routes are **not** auto-discovered. They are manually registered in `nuxt.config.ts` via the `pages:extend` hook, pointing to files in `app/`. When adding new pages, register them there.

### File Layout
- `App.vue` (root, outside `app/`) — shell with `<NuxtLayout><NuxtPage />`
- `app/layouts/default.vue` — navigation bar wrapper applied to all pages
- `app/Home.vue`, `app/About.vue`, `app/History.vue` — page components
- `app/LotteryCard.vue` — countdown card component
- `app/useGlobalTime.ts` — singleton composable for global time
- `app/types.ts` — shared TypeScript types (currently empty)

### Singleton Timer Pattern (`useGlobalTime`)
The core performance design: a **single `setInterval`** is shared across all components. Module-level variables (`now`, `timer`, `subscribers`) live outside the exported function so they persist across all composable calls. The timer starts on first component mount and stops when the last component unmounts. All `LotteryCard` components subscribe to this single `now` ref and derive their countdown via `computed`.

### Countdown Lifecycle
`Home.vue` holds the `lotteries` array. Each `LotteryCard` watches `remaining`; when it hits zero it emits `refresh` with the lottery `id`. `Home.vue` handles this by calling `fetchNextDraw(id)`, which simulates an API delay and sets a new `targetTimestamp` 60 seconds out.

### Styling
SCSS is used. `App.vue` has global (unscoped) body styles; all other components use `<style scoped>` or `<style lang="scss" scoped>`.
