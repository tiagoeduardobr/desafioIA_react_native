# AGENTS.md — desafioIA_react_native

## Purpose

React Native learning exercise focused on `useEffect`. Single-screen component (`ExercicioUseEffect`) implementing four useEffect scenarios. **The repo starts empty** — no project scaffolding, no package.json, no app.json. First task for any agent: initialize the project.

## Current state

- Repository has **zero commits** and **no tracked files**.
- Only file: `docs/desafio.md` (the exercise description — read it).
- No React Native toolchain present. No CI, no lint config, no test setup.

## Exercise requirements (4 effects, 1 component)

All four scenarios live in a single component. Each uses a distinct `useEffect`.

| # | Scenario | Key constraint |
|---|----------|----------------|
| 1 | Fetch posts from `https://jsonplaceholder.typicode.com/posts` on mount | Runs once (`[]`). Show loading spinner + error state. |
| 2 | Timer counting seconds from 0, increments every 1s | **Must clean up** (`clearInterval`) on unmount. |
| 3 | Text input filters posts by title with debounce (~500ms) | Depends on `[searchText, posts]`. Not on every keystroke. |
| 4 | Simulated online/offline toggling every few seconds | No external libs. Show warning when offline. Cleanup required. |

## Post-implementation questions (answer after coding)

1. Difference between no deps, `[]`, and `[var]`?
2. Which scenarios *require* cleanup (`return` inside useEffect)? Why?
3. What breaks in scenario 3 if `posts` is missing from deps?
4. How to *prove* scenario 2 timer stops when screen unmounts?

## Initialization guidance

First step must scaffold the project. Options (no preference set):

- **Expo** — simpler, recommended for this scope: `npx create-expo-app . --template blank`
- **React Native CLI** — `npx react-native init DesafioIA .` (requires Android/iOS toolchain)

After init, expect to create:
- `src/` or `app/` directory for `ExercicioUseEffect` component
- Wire it as the root screen in `App.tsx`

## Architecture notes

- Single component, no navigation, no state management beyond `useState` + `useEffect`.
- API layer: raw `fetch` (no axios or tanstack-query needed for scope).
- No native modules required. Pure JS/TS.
- Style: basic React Native `StyleSheet` is sufficient.

## Gotchas

- **Empty repo**: `git status` shows untracked `docs/` only. No commits exist. Do not assume a working RN project.
- **No `.gitignore`** by default — agents should create one after init (Expo template adds it; RN CLI may not).
- **JSONPlaceholder** may be slow on first request — that's expected, not a bug.
- **Debounce (scenario 3)**: implement with `setTimeout` inside useEffect + cleanup returning `clearTimeout`. Do *not* import a debounce library — the exercise validates understanding of cleanup.
- **Connectivity simulation (scenario 4)**: use `setInterval` to toggle a boolean state every few seconds. Do *not* import `@react-native-community/netinfo` — the exercise says "sem usar bibliotecas externas".
- **Single component**: do not split into multiple files unless the component becomes unwieldy. Not required by the exercise.
