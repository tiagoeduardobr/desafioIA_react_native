# AGENTS.md — desafioIA_react_native

## Purpose

React Native learning exercise focused on `useEffect`. Single-screen component (`ExercicioUseEffect`) implementing four useEffect scenarios.

**Metodologia:** Projeto guiado por IA OpenSource (OpenCode) usando orquestração de subagentes e Spec-Driven Development (SDD).

**Artefatos finais obrigatórios do projeto:**
- `README.md` — descrição do projeto, instruções de execução e aprendizados
- `docs/respostas.md` — respostas às perguntas pós-implementação (seção "Post-implementation questions")

## Current state

- Repository has **3 commits** (initial commit, docs adjustments, skills-lock).
- **Branch ativa:** `feature/implementacao-desafio-useeffect`
- **Projeto Expo inicializado** (SDK 57, TypeScript 6.0.3, template blank-typescript)
- **Componente implementado:** `src/components/exercicio-use-effect.tsx` com 4 cenários useEffect
- **Skills globais instaladas:** 23 Expo skills + `react-native-best-practices` (em `~/.agents/skills/`)
- **Plano revisado** em `.opencode/plans/` (2 planos disponíveis)
- Pendente: commit final dos artefatos da implementação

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

First step must scaffold the project (Expo já escolhido):

- **Expo** — `npx create-expo-app . --template blank`

After init, expect to create:
- `src/` or `app/` directory for `ExercicioUseEffect` component
- Wire it as the root screen in `App.tsx`

## Architecture notes

- Single component, no navigation, no state management beyond `useState` + `useEffect`.
- API layer: raw `fetch` (no axios or tanstack-query needed for scope).
- No native modules required. Pure JS/TS.
- Style: basic React Native `StyleSheet` is sufficient.

## Skill Conventions

Este projeto segue convenções oficiais das skills carregadas:

### expo-project-structure
- **kebab-case** para nomes de arquivo (ex: `exercicio-use-effect.tsx`, não `ExercicioUseEffect.tsx`)
- Componentes reutilizáveis em `src/components/`
- `StyleSheet.create({...})` ao final do arquivo do componente, não em arquivo separado
- Testes colocalizados (ex: `format-date.test.ts` ao lado de `format-date.ts`)
- Código do app em `src/`, config na raiz

### expo-data-fetching
- **fetch nativo** preferido sobre axios
- **Sempre verificar** `if (!response.ok)` após fetch — try/catch só captura erros de rede (DNS, timeout), não erros HTTP 4xx/5xx
- Para tokens sensíveis, usar `expo-secure-store` (não AsyncStorage)
- Variáveis de ambiente com prefixo `EXPO_PUBLIC_`
- React Query para apps complexos com cache

### react-native-best-practices
- Sub-skills disponíveis para projetos futuros: animations (Reanimated 4), gestures (Gesture Handler), SVG, on-device AI (ExecuTorch), rich text, multithreading, audio, JSI
- Skills da Software Mansion para React Native no New Architecture

## Gotchas

- **Repo scaffolded e projeto inicializado**: O repositório já tem 3 commits; o projeto Expo (SDK 57, blank-typescript) está inicializado — `package.json`, `App.tsx`, `index.ts`, `node_modules` e `src/components/exercicio-use-effect.tsx` já existem.
- **No `.gitignore`** by default — agents should create one after init (Expo template adds it; RN CLI may not).
- **Verificação de `response.ok`**: a skill `expo-data-fetching` exige `if (!response.ok)` — não confie apenas em try/catch para erros HTTP
- **kebab-case**: a skill `expo-project-structure` define kebab-case para nomes de arquivo (ex: `exercicio-use-effect.tsx`) — seguir esta convenção em todo o projeto
- **StyleSheet.create**: manter ao final do arquivo do componente, conforme `expo-project-structure`
- **JSONPlaceholder** may be slow on first request — that's expected, not a bug.
- **Debounce (scenario 3)**: implement with `setTimeout` inside useEffect + cleanup returning `clearTimeout`. Do *not* import a debounce library — the exercise validates understanding of cleanup.
- **Connectivity simulation (scenario 4)**: use `setInterval` to toggle a boolean state every few seconds. Do *not* import `@react-native-community/netinfo` — the exercise says "sem usar bibliotecas externas".
- **Single component**: do not split into multiple files unless the component becomes unwieldy. Not required by the exercise.
