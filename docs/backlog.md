# Plano: Implementação Completa — desafioIA_react_native

## Objetivo

Implementar o exercício de React Native focado em `useEffect`, conforme descrito em `docs/desafio.md` e `AGENTS.md`. O projeto consiste em um componente de tela única (`exercicio-use-effect`) com 4 cenários distintos de `useEffect`, iniciado com Expo + TypeScript.

## Escopo

### Dentro
- Instalação de skills OpenCode (Expo Official + react-native-best-practices) global
- Inicialização do projeto com Expo blank template (TypeScript)
- Criação do componente `src/components/exercicio-use-effect.tsx` com 4 cenários
- Atualização do `App.tsx` para renderizar o componente
- Respostas às 4 perguntas pós-implementação em `docs/respostas.md`
- Commit final com todos os artefatos

### Fora
- Testes automatizados (não exigido pelo desafio)
- Navegação entre telas (apenas 1 componente)
- Bibliotecas externas de UI ou estado
- Axios, TanStack Query, ou qualquer cliente HTTP além de `fetch`
- `@react-native-community/netinfo` (conectividade deve ser simulada)
- Splits em múltiplos componentes/arquivos
- Configuração de CI/CD

## Assumptions

1. **Expo é a escolha de inicialização** (recomendado pelo AGENTS.md, template blank)
2. **TypeScript** é usado (padrão do template blank do Expo)
3. **Node.js 26.2.0** e **npm 11.17.0** estão disponíveis no ambiente
4. O comando `npx skills` está disponível para instalar skills do OpenCode
5. O repositório atual tem apenas 1 commit (`Initial commit: add AGENTS.md and exercise description`)
6. Não há `.gitignore` — o Expo template criará um
7. JSONPlaceholder pode ser lento na primeira requisição (comportamento esperado)
8. Todos os 4 useEffects residem no MESMO componente (`exercicio-use-effect`)

## Dependências

- **Pré-requisitos**: Node.js, npm, Expo CLI (via npx)
- **Ordem de implementação**: Fase 0 → Fase 1 → Fase 2 → Fase 3 → Fase 4a → Fase 4 → Fase 5
  - Fases 0 e 1 são estritamente sequenciais (skills primeiro, depois init)
  - Fase 2 (implementação) depende da Fase 1 (projeto inicializado)
  - Fase 3 (verificação) depende da Fase 2
  - Fase 4a (README) depende da Fase 3
  - Fases 4 e 5 dependem da Fase 3

## Tasks

### Fase 0 — Setup de Skills OpenCode (Apenas Globais)

- [x] **TODO-INST-01:** Instalar Expo Official Skills globalmente – Concluído em [31/07/2026:09:14]
  - **Acceptance:** Skills Expo instaladas em `~/.config/opencode/skills/`
  - **Verify:** `npx skills list -g` mostra skills do Expo
  - **Command:** `npx skills@latest add expo/skills --skill '*' -g -y`
  - **Files:** `~/.config/opencode/skills/` (global)
  - **Complexidade:** baixa

- [x] **TODO-INST-02:** Instalar react-native-best-practices globalmente – Concluído em [31/07/2026:09:14]
  - **Acceptance:** Skills react-native instaladas em `~/.config/opencode/skills/`
  - **Verify:** `npx skills list -g` mostra `react-native-best-practices`
  - **Command:** `npx skills add software-mansion-labs/skills --skill react-native-best-practices -g -y`
  - **Files:** `~/.config/opencode/skills/` (global)
  - **Complexidade:** baixa

### Fase 1 — Inicialização do Projeto Expo

- [x] **TODO-EXP-01:** Criar projeto Expo com template blank – Concluído em [31/07/2026:08:14]
  - **Acceptance:** `package.json`, `App.tsx`, `app.json`, `tsconfig.json`, `.gitignore`, `assets/` criados
  - **Verify:** `ls package.json app.json tsconfig.json App.tsx` mostra todos os arquivos
  - **Command:** `npx create-expo-app . --template blank-typescript --yes --no-agents-md` (divergência: template `blank` do SDK 57 gera App.js sem tsconfig.json; `blank-typescript` atende os acceptance criteria de TypeScript — aprovado em code-review)
  - **Files:** `package.json`, `app.json`, `tsconfig.json`, `App.tsx`, `.gitignore`, `assets/`, `node_modules/`
  - **Complexidade:** baixa

- [x] **TODO-EXP-02:** Verificar compatibilidade de dependências – Concluído em [31/07/2026:08:23]
  - **Acceptance:** Todas as versões de pacotes são compatíveis
  - **Verify:** Comando executa sem erros
  - **Command:** `npx expo install --fix`
  - **Complexidade:** baixa

### Fase 2 — Implementação do Componente

- [x] **TODO-COMP-01:** Criar diretório `src/components/` e arquivo `exercicio-use-effect.tsx` – Concluído em [31/07/2026:08:44]
  - **Acceptance:** Arquivo criado em `src/components/exercicio-use-effect.tsx`. Manter `StyleSheet.create({...})` ao final do arquivo do componente (convenção `expo-project-structure`).
  - **Verify:** `ls src/components/exercicio-use-effect.tsx`
  - **Files:** `src/components/exercicio-use-effect.tsx`
  - **Complexidade:** média

- [x] **TODO-COMP-02:** Implementar Cenário 1 — Fetch de posts no mount – Concluído em [31/07/2026:08:44]
  - **Acceptance:** Ao montar o componente, busca `https://jsonplaceholder.typicode.com/posts`. Mostra indicador de loading enquanto carrega. Mostra mensagem de erro se a requisição falhar. **Verifica `if (!response.ok)` para capturar erros HTTP 4xx/5xx, não apenas erros de rede.** Executa apenas uma vez (`[]`).
  - **Verify:** Código usa `useEffect` com `[]`, estado `loading`/`error`/`posts`, `fetch` com try/catch, `ActivityIndicator` para loading. Verificação de `if (!response.ok)` antes de `response.json()`.
  - **Files:** `src/components/exercicio-use-effect.tsx`
  - **Complexidade:** média

- [x] **TODO-COMP-03:** Implementar Cenário 2 — Timer com setInterval + cleanup – Concluído em [31/07/2026:08:44]
  - **Acceptance:** Contador de segundos iniciando em 0, incrementa a cada 1s. `clearInterval` no cleanup do useEffect. Cleanup é essencial para evitar vazamento de memória.
  - **Verify:** `useEffect` com `setInterval` e `return () => clearInterval(...)`. Array deps vazio `[]`.
  - **Files:** `src/components/exercicio-use-effect.tsx`
  - **Complexidade:** baixa

- [x] **TODO-COMP-04:** Implementar Cenário 3 — Input de busca com debounce ~500ms – Concluído em [31/07/2026:08:44]
  - **Acceptance:** Campo `TextInput` para filtrar posts por título. Usa `setTimeout` dentro do useEffect com cleanup `clearTimeout`. Dependências: `[searchText, posts]`. Não filtra a cada tecla — espera ~500ms de inatividade.
  - **Verify:** `useEffect` com `setTimeout` e `return () => clearTimeout(...)`. Array deps `[searchText, posts]`. Estado `searchText` controlado pelo input.
  - **Files:** `src/components/exercicio-use-effect.tsx`
  - **Complexidade:** média

- [x] **TODO-COMP-05:** Implementar Cenário 4 — Simular online/offline com setInterval – Concluído em [31/07/2026:08:44]
  - **Acceptance:** Simula conectividade alternando estado a cada poucos segundos. Mostra aviso quando "offline". Cleanup do intervalo. Sem dependências externas.
  - **Verify:** `useEffect` com `setInterval` e `return () => clearInterval(...)`. Estado `isOnline` alterna a cada ~3-5s. Exibe `<View>` ou `<Text>` de aviso quando offline.
  - **Files:** `src/components/exercicio-use-effect.tsx`
  - **Complexidade:** média

- [x] **TODO-APP-01:** Atualizar `App.tsx` para renderizar `exercicio-use-effect` – Concluído em [31/07/2026:08:44]
  - **Acceptance:** `App.tsx` importa e renderiza `<ExercicioUseEffect />` como componente raiz
  - **Verify:** `App.tsx` contém `import ExercicioUseEffect from './src/components/exercicio-use-effect'`
  - **Files:** `App.tsx`
  - **Complexidade:** baixa

### Fase 3 — Verificação

- [x] **TODO-VRF-01:** Verificar que o projeto compila – Concluído em [31/07/2026:09:14]
  - **Acceptance:** Expo bundler consegue processar o projeto sem erros de TypeScript
  - **Verify:** `npx expo export --platform web` (ou `npx tsc --noEmit`) executa sem erros
  - **Complexidade:** baixa

### Fase 4a — README de Portfolio

- [x] **TODO-README-01:** Criar `README.md` raiz com estrutura portfolio-ready – Concluído em [31/07/2026:09:14]
  - **Acceptance:** README.md contém: título e badge, sobre o projeto, tecnologias & metodologia (OpenCode, SDD, skills), os 4 cenários useEffect, questionário respondido, estrutura do projeto, seção "🎯 Para Recrutadores"
  - **Verify:** README.md legível e completo
  - **Files:** `README.md`
  - **Complexidade:** média

### Fase 4 — Perguntas Pós-Implementação

- [x] **TODO-DOC-01:** Responder às 4 perguntas em `docs/respostas.md` – Concluído em [31/07/2026:09:14]
  - **Acceptance:** Arquivo `docs/respostas.md` criado com respostas claras e fundamentadas
  - **Verify:** Arquivo existe e contém respostas para as 4 questões do `docs/desafio.md`
  - **Files:** `docs/respostas.md`
  - **Complexidade:** baixa

### Fase 5 — Finalização

- [x] **TODO-CMT-01:** Commit final com todos os artefatos – Concluído em [31/07/2026:11:15]
  - **Acceptance:** Todos os arquivos do projeto commitados no git
  - **Verify:** `git status` limpo, `git log --oneline` mostra o novo commit
  - **Complexidade:** baixa

## Riscos

| Risco | Mitigação |
|-------|-----------|
| Instalação global de skills falha | Verificar conectividade e nome do repositório. Fallback: pular instalação de skills e continuar. |
| `npx create-expo-app` falha por Node.js muito novo (v26) | Usar `npx create-expo-app@latest` com flag `--yes`. Se falhar, tentar downgrade de Node ou usar o template via `npx create-expo-app --template blank --yes` com versão específica. |
| JSONPlaceholder fora do ar | O código deve tratar erro no fetch e mostrar mensagem. Isso é parte do requisito, não um blocker. |
| Expo export precisa de browser | `npx expo export --platform web` pode precisar de puppeteer/headless Chrome. Fallback: `npx tsc --noEmit` para verificar TypeScript apenas. |
| Ambiente termux não suporta Expo Go | A verificação pode ser limitada a `npx tsc --noEmit`. O importante é que o código compile sem erros de tipo. |

## Ordem de Implementação

```
Fase 0 (Skills) → Fase 1 (Init) → Fase 2 (Componente + App) → Fase 3 (Verificação) → Fase 4a (README) → Fase 4 (Respostas) → Fase 5 (Commit)
```

- TODO-INST-01 e TODO-INST-02 podem ser paralelizados (ambos instalam skills globais)
- TODO-COMP-02, TODO-COMP-03, TODO-COMP-04, TODO-COMP-05 são paralelizáveis no DESIGN, mas como estão no mesmo arquivo, devem ser implementados sequencialmente
- TODO-VRF-01 depende de TODO-APP-01 e TODO-COMP-*

## Verificação Final

Antes de marcar como concluído:

- [x] Projeto Expo compila sem erros (`npx tsc --noEmit` ou `npx expo export --platform web`) – Concluído em [31/07/2026:11:15]
- [x] Componente `exercicio-use-effect` contém 4 `useEffect` distintos – Concluído em [31/07/2026:11:15]
- [x] Cenário 1: fetch com loading/error states – Concluído em [31/07/2026:11:15]
- [x] Cenário 2: timer com cleanup (clearInterval) – Concluído em [31/07/2026:11:15]
- [x] Cenário 3: debounce com setTimeout + clearTimeout, deps `[searchText, posts]` – Concluído em [31/07/2026:11:15]
- [x] Cenário 4: simulação online/offline com cleanup – Concluído em [31/07/2026:11:15]
- [x] `App.tsx` renderiza o componente – Concluído em [31/07/2026:11:15]
- [x] `docs/respostas.md` responde às 4 perguntas – Concluído em [31/07/2026:11:15]
- [x] `README.md` existe na raiz com seções completas – Concluído em [31/07/2026:11:15]
- [x] Todos os arquivos commitados no git – Concluído em [31/07/2026:11:15]
