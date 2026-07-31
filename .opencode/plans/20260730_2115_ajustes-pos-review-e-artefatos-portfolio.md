# Plano: Ajustes Pós-Review + Artefatos de Portfolio

## Objetivo

Implementar as correções e melhorias identificadas pela code-review que usou as skills `expo-project-structure`, `expo-data-fetching` e `react-native-best-practices`. O plano cobre 4 frentes de trabalho:

1. **docs/backlog.md** — corrigir nomenclatura kebab-case, adicionar `response.ok`, `StyleSheet.create` ao final, fase de README + respostas
2. **AGENTS.md** — atualizar estado real, adicionar seção "Skill Conventions", remover RN CLI, adicionar gotchas
3. **README.md (novo)** — documento de portfolio para recrutamento
4. **Plano de execução atual** — remover TODO-INST-03/04 (skills locais), converter PascalCase para kebab-case, adicionar fase de README

## Escopo

### Dentro
- Correção de nomenclatura: `ExercicioUseEffect.tsx` → `exercicio-use-effect.tsx` (kebab-case)
- Adição de verificação `if (!response.ok)` no Cenário 1 (fetch)
- Adição de nota `StyleSheet.create({...})` ao final do arquivo
- Remoção de tasks de instalação local de skills (TODO-INST-03, TODO-INST-04)
- Atualização do `backlog.md` com nova fase para README.md
- Atualização do `AGENTS.md` com seção "Skill Conventions"
- Criação de `README.md` (portfolio)
- Criação/atualização de `docs/respostas.md` (4 perguntas)
- Ajuste de paths de import em TODO-APP-01 e TODO-COMP-01

### Fora
- Implementação do componente React Native (já existe no plano anterior)
- Inicialização do projeto Expo (já existe no plano anterior)
- Testes automatizados (não exigido pelo desafio)
- Configuração de CI/CD
- Qualquer alteração no código-fonte além de renomeação de arquivo

## Assumptions

1. Skills já estão instaladas globalmente (`skills-lock.json` confirma Expo + react-native-best-practices)
2. Branch ativa é `feature/implementacao-desafio-useeffect`
3. O repositório tem 1 commit (`5f12f42`)
4. `docs/backlog.md` e `.opencode/plans/20260730_1900_*.md` são as referências atuais a serem ajustadas
5. `AGENTS.md` atual está desatualizado e precisa refletir estado real
6. A renomeação de `ExercicioUseEffect.tsx` para `exercicio-use-effect.tsx` afeta imports em `App.tsx`
7. README.md deve ser um documento de portfolio em português (público-alvo: recrutadores)

## Dependências

- **Pré-requisitos**: Nenhum (arquivos de documentação e configuração apenas)
- **Ordem**: Fase 0 (preparação) → Fase 1 (AGENTS.md) → Fase 2 (backlog.md) → Fase 3 (README.md) → Fase 4 (respostas.md) → Fase 5 (planos) → Fase 6 (verificação) → Fase 7 (commit)
  - Fase 1, 2, 3, 4, 5 são paralelizáveis (arquivos independentes)
  - Fase 6 (verificação) depende de Fases 1-5
  - Fase 7 (commit) depende da Fase 6

## Tasks

### Fase 0 — Preparação e Leitura de Contexto

- [x] **TODO-PREP-01:** Ler `docs/desafio.md` completo para embasar respostas – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Conteúdo do desafio lido e compreendido
  - **Verify:** Respostas em `docs/respostas.md` cobrem exatamente as 4 perguntas
  - **Files:** `docs/desafio.md`
  - **Complexidade:** baixa

- [x] **TODO-PREP-02:** Ler skills carregadas para confirmar convenções – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Regras de `expo-project-structure`, `expo-data-fetching`, `react-native-best-practices` verificadas
  - **Verify:** Plano gerado reflete as convenções oficiais
  - **Files:** Skills via `npx skills list -g`
  - **Complexidade:** baixa

### Fase 1 — Atualização do AGENTS.md

- [x] **TODO-AGENTS-01:** Atualizar seção "Purpose" para mencionar método (SDD, subagentes, OpenCode) – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Purpose reflete que o projeto é guiado por IA com OpenCode
  - **Verify:** Linha "Projeto guiado por IA OpenSource (OpenCode)" presente
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

- [x] **TODO-AGENTS-02:** Atualizar "Current state" com informações reais – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Substituir "zero commits" e "empty repo" pelo estado real:
    - Branch ativa: `feature/implementacao-desafio-useeffect`
    - Skills instaladas: 23 Expo + react-native-best-practices (via `skills-lock.json`)
    - Plano revisado em `.opencode/plans/`
  - **Verify:** AGENTS.md reflete commits, branch, skills instaladas
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

- [x] **TODO-AGENTS-03:** Remover opção "React Native CLI" do "Initialization guidance" – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Apenas Expo permanece como opção de inicialização
  - **Verify:** Seção não menciona mais `npx react-native init`
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

- [x] **TODO-AGENTS-04:** Adicionar seção "Skill Conventions" com regras obrigatórias – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Seção lista convenções:
    - `expo-project-structure`: kebab-case para arquivos, `src/components/`, `StyleSheet.create` ao final, colocar estilos no mesmo arquivo
    - `expo-data-fetching`: fetch nativo > axios, sempre `if (!response.ok)`, `expo-secure-store` para tokens
    - `react-native-best-practices`: sub-skills disponíveis (animations, gestures, svg, audio, etc.)
  - **Verify:** Seção "Skill Conventions" existe e lista as 3 skills com suas regras
  - **Files:** `AGENTS.md`
  - **Complexidade:** média

- [x] **TODO-AGENTS-05:** Adicionar artefatos finais (README.md, respostas.md) na seção de propósito – Concluído em [30/07/2026:23:00]
  - **Acceptance:** AGENTS.md menciona que README.md e docs/respostas.md são artefatos finais obrigatórios
  - **Verify:** Referência a ambos os arquivos na seção "Purpose" ou nova seção
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

- [x] **TODO-AGENTS-06:** Adicionar gotchas sobre `response.ok` e kebab-case – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Gotchas atualizados com:
    - "Sempre verificar `if (!response.ok)` no fetch — `try/catch` só captura erros de rede"
    - "kebab-case para nomes de arquivo conforme `expo-project-structure`"
  - **Verify:** Dois novos itens na seção "Gotchas"
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

### Fase 2 — Ajustes no docs/backlog.md

- [x] **TODO-BACKLOG-01:** Renomear referências de `ExercicioUseEffect.tsx` para `exercicio-use-effect.tsx` – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Todas as ocorrências de `ExercicioUseEffect` no backlog mudam para `exercicio-use-effect`
  - **Verify:** `grep -i "ExercicioUseEffect" docs/backlog.md` retorna vazio
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

- [x] **TODO-BACKLOG-02:** Adicionar `response.ok` no Acceptance/Verify de TODO-COMP-02 – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Acceptance de TODO-COMP-02 inclui "Verifica `if (!response.ok)` — erros HTTP 4xx/5xx são tratados, não apenas erros de rede"
  - **Verify:** Verify lista "Verificação de `response.ok` antes de `response.json()`"
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

- [x] **TODO-BACKLOG-03:** Adicionar nota `StyleSheet.create({...})` ao final em TODO-COMP-01 – Concluído em [30/07/2026:23:00]
  - **Acceptance:** TODO-COMP-01 inclui "Manter `StyleSheet.create({...})` ao final do arquivo (skill `expo-project-structure`)"
  - **Verify:** Nota de estilo presente na task
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

- [x] **TODO-BACKLOG-04:** Ajustar TODO-APP-01 com novo path de import kebab-case – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Import em App.tsx aponta para `./src/components/exercicio-use-effect`
  - **Verify:** Verify de TODO-APP-01 usa o caminho kebab-case
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

- [x] **TODO-BACKLOG-05:** Adicionar nova Fase 4a (README.md) entre Verificação e Respostas – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Nova fase "Fase 4a — README de Portfolio" com task TODO-README-01
  - **Verify:** Fase listada antes da Fase 4 (Respostas) e Fase 5 (Commit)
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

- [x] **TODO-BACKLOG-06:** Atualizar ordem de implementação e verificação final no backlog – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Seção "Ordem de Implementação" inclui nova fase 4a. Verificação final lista README.md e respostas.md
  - **Verify:** Ambos os artefatos aparecem na checklist final
  - **Files:** `docs/backlog.md`
  - **Complexidade:** baixa

### Fase 3 — Criação do README.md (Portfolio)

- [x] **TODO-README-01:** Criar `README.md` raiz com estrutura de portfolio – Concluído em [30/07/2026:23:00]
  - **Acceptance:** README.md contém:
    - Título e badge "🚀 desafioIA_react_native"
    - Sobre: exercício React Native focado em useEffect
    - Tecnologias & Metodologia: React Native + Expo + TypeScript + OpenCode AI + SDD + Skills
    - Os 4 Cenários useEffect com descrição técnica de cada um
    - Questionário Respondido (link/referência a docs/respostas.md)
    - Estrutura do Projeto (árvore de diretórios)
    - Seção "🎯 Para Recrutadores" destacando competências demonstradas
  - **Verify:** `README.md` legível, bem formatado em Markdown, seções completas
  - **Files:** `README.md`
  - **Complexidade:** média

- [x] **TODO-README-02:** Escrever seção "Os 4 Cenários useEffect" com detalhes técnicos – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Cada cenário descrito com:
    - O que faz (comportamento)
    - Como implementou (useEffect com quais deps, cleanup, etc.)
    - Diferenciais técnicos (response.ok, debounce manual, cleanup obrigatório)
  - **Verify:** 4 subseções, uma para cada cenário
  - **Files:** `README.md`
  - **Complexidade:** média

- [x] **TODO-README-03:** Escrever seção "Para Recrutadores" – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Seção destaca:
    - Domínio de useEffect e cleanup
    - Entendimento de dependências e closures
    - Debounce manual (sem bibliotecas externas)
    - Fetch assíncrono com tratamento de erros HTTP + rede
    - Projeto orquestrado por IA com metodologia SDD
    - Uso de skills oficiais (Expo, Software Mansion)
  - **Verify:** Seção "🎯 Para Recrutadores" presente e convincente
  - **Files:** `README.md`
  - **Complexidade:** baixa

### Fase 4 — Criação do docs/respostas.md

- [x] **TODO-RESPOSTAS-01:** Responder à Pergunta 1 — Diferença entre `[]`, `[var]` e sem deps – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Resposta clara e didática explicando:
    - Sem deps: executa em todo render
    - `[]`: executa apenas no mount
    - `[var]`: executa no mount e quando `var` muda
  - **Verify:** Resposta usa exemplos do próprio exercício
  - **Files:** `docs/respostas.md`
  - **Complexidade:** baixa

- [x] **TODO-RESPOSTAS-02:** Responder à Pergunta 2 — Quais cenários exigem cleanup – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Resposta identifica:
    - Cenário 2 (timer): `clearInterval` obrigatório
    - Cenário 3 (debounce): `clearTimeout` obrigatório para cancelar setTimeout anterior
    - Cenário 4 (conectividade): `clearInterval` obrigatório
    - Cenário 1 (fetch): não obrigatório, mas recomendado (AbortController)
  - **Verify:** 4 cenários analisados individualmente
  - **Files:** `docs/respostas.md`
  - **Complexidade:** baixa

- [x] **TODO-RESPOSTAS-03:** Responder à Pergunta 3 — O que acontece sem `posts` nas deps do debounce – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Explica que sem `posts` como dependência, o filtro usa o valor **stale** (closure capturado no render anterior), não filtrando corretamente quando posts chegam da API
  - **Verify:** Resposta menciona closure stale e comportamento incorreto
  - **Files:** `docs/respostas.md`
  - **Complexidade:** baixa

- [x] **TODO-RESPOSTAS-04:** Responder à Pergunta 4 — Como provar que o timer para ao desmontar – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Sugere método prático: adicionar `console.log` no cleanup + `clearInterval`. Usar React DevTools ou um botão "toggle" para montar/desmontar o componente. Observar que o `console.log` do cleanup é chamado e o contador para.
  - **Verify:** Resposta inclui método verificável (console.log, botão toggle, ou React DevTools)
  - **Files:** `docs/respostas.md`
  - **Complexidade:** baixa

### Fase 5 — Ajustes no Plano de Execução (.opencode/plans/)

- [x] **TODO-PLAN-01:** Remover TODO-INST-03 e TODO-INST-04 do plano de execução – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Tasks de instalação local de skills removidas (skills são apenas globais neste projeto)
  - **Verify:** Arquivo não contém mais "TODO-INST-03" nem "TODO-INST-04"
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

- [x] **TODO-PLAN-02:** Renomear `ExercicioUseEffect` → `exercicio-use-effect` em todo o plano de execução – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Todas as referências a `ExercicioUseEffect.tsx` mudam para `exercicio-use-effect.tsx` (e imports correspondentes)
  - **Verify:** `grep -i "ExercicioUseEffect" .opencode/plans/20260730_1900_*.md` retorna vazio
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

- [x] **TODO-PLAN-03:** Adicionar `response.ok` no Acceptance/Verify do Cenário 1 no plano de execução – Concluído em [30/07/2026:23:00]
  - **Acceptance:** TODO-COMP-02 no plano inclui verificação de `response.ok`
  - **Verify:** Acceptance menciona "Verifica `if (!response.ok)`"
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

- [x] **TODO-PLAN-04:** Adicionar `StyleSheet.create({...})` ao final como nota de estilo – Concluído em [30/07/2026:23:00]
  - **Acceptance:** TODO-COMP-01 inclui nota sobre posicionamento do StyleSheet.create ao final
  - **Verify:** Nota "Manter `StyleSheet.create({...})` ao final do arquivo" presente
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

- [x] **TODO-PLAN-05:** Adicionar nova Fase 4a (README.md) entre Verificação e Respostas – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Nova task TODO-README-01 na ordem correta (após VRF, antes de DOC)
  - **Verify:** Fases renumeradas: 3 (VRF) → 4a (README) → 4 (Respostas) → 5 (Commit)
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

- [x] **TODO-PLAN-06:** Atualizar escopo "Dentro" e "Fora" para incluir README.md como artefato – Concluído em [30/07/2026:23:00]
  - **Acceptance:** "Dentro" lista README.md. "Fora" continua sem testes/CI/navegação.
  - **Verify:** README.md listado em "Dentro"
  - **Files:** `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
  - **Complexidade:** baixa

### Fase 6 — Verificação

- [x] **TODO-VRF-ALL-01:** Verificar consistência entre todos os arquivos – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Todos os arquivos usam a mesma nomenclatura (kebab-case), mesmas convenções
  - **Verify:** `grep -r "ExercicioUseEffect" docs/ .opencode/plans/ AGENTS.md README.md 2>/dev/null` retorna vazio
  - **Files:** `AGENTS.md`, `docs/backlog.md`, `.opencode/plans/20260730_1900_*.md`, `README.md`
  - **Complexidade:** baixa

- [x] **TODO-VRF-ALL-02:** Verificar que README.md e respostas.md têm qualidade para portfolio – Concluído em [30/07/2026:23:00]
  - **Acceptance:** Ambos os arquivos estão completos, bem escritos, sem erros de português
  - **Verify:** Leitura final humana ou por code-review
  - **Files:** `README.md`, `docs/respostas.md`
  - **Complexidade:** baixa

- [x] **TODO-VRF-ALL-03:** Verificar que AGENTS.md reflete estado real do projeto – Concluído em [30/07/2026:23:00]
  - **Acceptance:** AGENTS.md não contém informação desatualizada (zero commits, empty repo, RN CLI)
  - **Verify:** Leitura completa do AGENTS.md — tudo factualmente correto
  - **Files:** `AGENTS.md`
  - **Complexidade:** baixa

### Fase 7 — Commit Final

- [x] **TODO-CMT-ALL-01:** Commit de todos os arquivos ajustados – Concluído em [30/07/2026:23:00]
  - **Acceptance:** `git status` limpo, todos os arquivos abaixo commitados:
    - `AGENTS.md`
    - `docs/backlog.md`
    - `README.md`
    - `docs/respostas.md`
    - `.opencode/plans/20260730_1900_implementacao-completa-desafio-useeffect.md`
    - `skills-lock.json` (se alterado)
  - **Verify:** `git log --oneline -3` mostra o novo commit
  - **Complexidade:** baixa

## Riscos

| Risco | Mitigação |
|-------|-----------|
| Inconsistência entre arquivos (um usa PascalCase, outro kebab-case) | Usar `grep -r "ExercicioUseEffect"` em todos os arquivos para garantir zero ocorrências |
| README.md muito genérico, sem valor de portfolio | Seguir estrutura definida com seção "Para Recrutadores" destacando competências técnicas |
| Respostas incorretas ou incompletas | Validar cada resposta contra o comportamento real do React (docs oficiais do React sobre useEffect) |
| AGENTS.md ainda conter "zero commits" após edição | Verificação explícita na Fase 6 |
| Mensagem de commit genérica | Usar mensagem descritiva: "docs: ajusta AGENTS.md, backlog e planos após code-review; adiciona README de portfolio e respostas" |

## Ordem de Implementação

```
Fase 0 (Preparação) → [Fase 1, 2, 3, 4, 5 em paralelo] → Fase 6 (Verificação) → Fase 7 (Commit)
```

- Fase 0 é estritamente sequencial (leitura de contexto)
- Fases 1, 2, 3, 4, 5 são paralelizáveis (cada uma modifica arquivos diferentes)
  - Fase 1: `AGENTS.md` (apenas)
  - Fase 2: `docs/backlog.md` (apenas)
  - Fase 3: `README.md` (apenas)
  - Fase 4: `docs/respostas.md` (apenas)
  - Fase 5: `.opencode/plans/20260730_1900_*.md` (apenas)
- Fase 6 depende de todas as fases 1-5
- Fase 7 depende da Fase 6

## Verificação Final

Antes de marcar como concluído:

- [x] `grep -r "ExercicioUseEffect" docs/ .opencode/plans/ AGENTS.md` retorna vazio (kebab-case consistente) – Concluído em [30/07/2026:23:00]
- [x] `grep "response.ok" docs/backlog.md` encontra pelo menos uma ocorrência – Concluído em [30/07/2026:23:00]
- [x] `grep "StyleSheet.create" docs/backlog.md` encontra pelo menos uma ocorrência – Concluído em [30/07/2026:23:00]
- [x] `grep "TODO-INST-0[34]" .opencode/plans/20260730_1900_*.md` retorna vazio (removidos) – Concluído em [30/07/2026:23:00]
- [x] `grep -c "Skill Conventions" AGENTS.md` retorna >= 1 – Concluído em [30/07/2026:23:00]
- [x] `grep "npx react-native init" AGENTS.md` retorna vazio (RN CLI removido) – Concluído em [30/07/2026:23:00]
- [x] `README.md` existe na raiz com seções completas – Concluído em [30/07/2026:23:00]
- [x] `docs/respostas.md` responde às 4 perguntas – Concluído em [30/07/2026:23:00]
- [x] `git status` mostra apenas os arquivos esperados como modificados/novos – Concluído em [30/07/2026:23:00]
