# 🚀 desafioIA_react_native

> Exercício React Native focado em `useEffect` — 4 cenários, 1 componente.
> Projeto guiado por IA OpenSource (OpenCode) com orquestração de subagentes e
> Spec-Driven Development (SDD).

## 📱 Sobre

Este repositório contém um exercício prático de **React Native** que explora os quatro principais padrões de `useEffect` encontrados em aplicações mobile reais. O projeto foi construído com **Expo + TypeScript** utilizando uma metodologia de desenvolvimento totalmente orquestrada por inteligência artificial — do planejamento à implementação, revisão e commit.

Cada cenário foi desenhado para testar um aspecto específico do hook `useEffect`: montagem e desmontagem de componentes, limpeza de efeitos colaterais, debounce de entrada do usuário e simulação de estados globais. O resultado é um componente de tela única que serve como referência didática e demonstração de boas práticas.

## 🧠 Tecnologias & Metodologia

| Tecnologia | Uso |
|------------|-----|
| **React Native + Expo** | Framework mobile cross-platform para iOS e Android |
| **TypeScript** | Tipagem estática para maior segurança e produtividade |
| **OpenCode AI** | Orquestração de subagentes inteligentes (task-planner, dev, code-review, git-commit) |
| **Spec-Driven Development** | Especificação antes do código, revisão antes da execução |
| **Skills Expo Official** | Convenções oficiais: `expo-project-structure`, `expo-data-fetching` |
| **Software Mansion Skills** | Boas práticas da indústria: `react-native-best-practices` |

## ⚡ Os 4 Cenários useEffect

### 1. Fetch de Posts com Loading/Error State

**O que faz:** Ao montar o componente, busca uma lista de posts da API pública JSONPlaceholder (`https://jsonplaceholder.typicode.com/posts`). Exibe um indicador de carregamento (ActivityIndicator) enquanto os dados não chegam. Se a requisição falhar, mostra uma mensagem de erro.

**Como implementou:**
- `useEffect` com array de dependências vazio (`[]`) — executa **uma única vez** ao montar
- Estados gerenciados com `useState`: `loading`, `error`, `posts`
- Fetch nativo com `try/catch` para erros de rede
- **Diferencial:** verificação explícita de `if (!response.ok)` para capturar erros HTTP 4xx/5xx — não apenas erros de DNS/timeout no `catch`

**Relevância:** Padrão universal de busca de dados em React Native. Domínio de estados assíncronos (loading → error → data) e tratamento robusto de falhas de rede e HTTP.

---

### 2. Timer com Cleanup Obrigatório

**O que faz:** Um cronômetro que inicia em 0 e incrementa a cada 1 segundo enquanto o componente está montado.

**Como implementou:**
- `useEffect` com `setInterval` e array de dependências vazio (`[]`)
- Cleanup com `return () => clearInterval(id)` — essencial para evitar vazamento de memória
- Se o componente desmontar, o intervalo é imediatamente limpo

**Relevância:** Demonstra o conceito de *efeitos colaterais persistentes* — operações que, se não limpas, continuam executando em segundo plano mesmo após o componente não existir mais. Um dos erros mais comuns em React.

---

### 3. Busca com Debounce (500ms)

**O que faz:** Um campo de texto (TextInput) permite ao usuário filtrar os posts pelo título. O filtro **não** é aplicado a cada tecla digitada — aguarda ~500ms de inatividade para aplicar o filtro.

**Como implementou:**
- `useEffect` com `setTimeout` + `clearTimeout` no cleanup
- Dependências: `[searchText, posts]` — reage a mudanças no texto OU na lista de posts
- **Diferencial:** implementação **manual** de debounce com `setTimeout`/`clearTimeout`, sem lodash ou qualquer biblioteca externa. Isso valida o entendimento de:
  - Cleanup cancelando o timeout anterior a cada nova digitação
  - Closures: o timeout captura o valor correto de `searchText` e `posts` no momento em que é agendado

**Relevância:** Padrão essencial para formulários, busca em tempo real e autocomplete. Entender debounce sem abstrações de terceiros demonstra domínio profundo de useEffect, closures e ciclo de vida.

---

### 4. Simulação de Conectividade Online/Offline

**O que faz:** Um `setInterval` alterna o estado de conectividade (online/offline) a cada ~3-5 segundos. Quando o status muda para "offline", um aviso visual é exibido na tela.

**Como implementou:**
- `useEffect` com `setInterval` alternando um estado booleano `isOnline`
- Cleanup com `return () => clearInterval(id)` obrigatório
- **Diferencial:** zero dependências externas — sem `@react-native-community/netinfo`. A simulação é puramente para demonstrar o padrão de reatividade a mudanças de estado global.

**Relevância:** Simula um padrão comum de UX em apps mobile: detectar e comunicar mudanças de conectividade ao usuário. O cleanup rigoroso evita que o intervalo continue rodando em componentes desmontados.

## ❓ Questionário Respondido

As respostas completas para as 4 perguntas pós-implementação estão disponíveis em [`docs/respostas.md`](docs/respostas.md):

1. Qual a diferença entre não passar array de dependências, passar `[]` e passar `[variavel]`?
2. Em quais cenários a função de limpeza (`return` dentro do `useEffect`) é obrigatória? Por quê?
3. O que aconteceria com o filtro do cenário 3 se você esquecesse de incluir a lista de posts nas dependências?
4. Como comprovar, na prática, que o cronômetro do cenário 2 realmente para quando a tela é fechada?

## 📂 Estrutura do Projeto

```
desafioIA_react_native/
├── assets/                            # Assets do Expo (ícones, splash)
├── docs/
│   ├── backlog.md                     # Plano detalhado de implementação
│   ├── desafio.md                     # Descrição original do exercício
│   └── respostas.md                   # Respostas ao questionário pós-implementação
├── src/
│   └── components/
│       └── exercicio-use-effect.tsx   # 🎯 Componente principal (4 useEffects, 1 arquivo)
├── .agents/
│   └── skills/                        # Skills de referência (Software Mansion)
├── .opencode/
│   ├── plans/                         # Planos de implementação orquestrados
│   └── skills/                        # Skills locais do projeto
├── AGENTS.md                          # Instruções para agentes OpenCode
├── App.tsx                            # Entry point da aplicação
├── app.json                           # Configuração do Expo
├── package.json                       # Dependências do projeto
├── tsconfig.json                      # Configuração do TypeScript
└── README.md                          # 📄 Este arquivo
```

## 🔄 Metodologia: Projeto Guiado por IA

Este projeto foi desenvolvido com uma abordagem inovadora: **orquestração de subagentes de IA** utilizando o [OpenCode](https://github.com/opencode-ai), uma ferramenta OpenSource que coordena agentes especializados para cada etapa do desenvolvimento:

### Fluxo de trabalho

```
📋 task-planner   →   🛠️ dev   →   👁️ code-review   →   💾 git-commit
(planeja)             (implementa)     (revisa)             (commita)
```

1. **Spec-Driven Development (SDD):** Toda implementação começa com uma especificação — o plano é escrito e revisado antes de qualquer linha de código ser escrita
2. **Skills especializadas:** Skills oficiais (Expo, Software Mansion) são carregadas automaticamente para garantir que o código siga convenções da indústria
3. **Code Review automatizado:** Cada implementação passa por revisão de código antes de ser commitada
4. **Verificação multi-estágio:** Build, lint e testes são executados automaticamente antes de marcar como concluído

### Skills utilizadas

| Skill | Fonte | Função |
|-------|-------|--------|
| `expo-project-structure` | Expo Official | Define estrutura de diretórios e convenções de nomenclatura (kebab-case) |
| `expo-data-fetching` | Expo Official | Boas práticas para fetch, tratamento de erros HTTP e cache |
| `react-native-best-practices` | Software Mansion | Padrões de produção para React Native no New Architecture |

## 🎯 Para Recrutadores

Este projeto foi desenhado como **vitrine técnica** para demonstrar as seguintes competências:

### 🟢 Domínio de React Native e Hooks

- **4 padrões distintos de `useEffect`** implementados corretamente em um mesmo componente: mount, interval, debounce e simulação de estado global
- **Cleanup rigoroso** em todos os cenários que exigem (`clearInterval`, `clearTimeout`) — prevenindo vazamentos de memória e comportamentos indesejados
- **Entendimento profundo de dependências:** `[]` vs `[var]` vs sem array — e o impacto de closures stale quando dependências são omitidas

### 🟢 Tratamento de Erros em APIs

- **Verificação de `response.ok`** para capturar erros HTTP 4xx/5xx — não apenas erros de rede no `catch`
- **Estados de UI completos:** loading → erro → dados, com feedback visual para o usuário (ActivityIndicator, mensagens de erro)

### 🟢 Implementação de Debounce Manual

- **Sem lodash, sem bibliotecas externas** — debounce implementado com `setTimeout` + `clearTimeout` dentro do `useEffect`
- Valida entendimento de **closures**, **timers** e **limpeza de efeitos colaterais** — conceitos que bibliotecas prontas abstraem

### 🟢 Metodologia SDD (Spec-Driven Development)

- **Plano antes do código:** cada funcionalidade foi especificada, aceita e planejada antes da implementação
- **Code review obrigatório:** toda implementação passou por revisão automatizada antes de integrar
- **Rastreabilidade completa:** o plano (`docs/backlog.md`) documenta cada decisão, risco e critério de aceitação

### 🟢 Orquestração por IA com OpenCode

- Projeto inteiro guiado por **agentes de IA autônomos e especializados**
- **Skills oficiais** da Expo e Software Mansion garantem que o código siga as convenções mais atualizadas da indústria
- Demonstra capacidade de trabalhar com **ferramentas de IA generativa** no ciclo de desenvolvimento — skill cada vez mais valorizada no mercado

### 🟢 TypeScript + Expo

- Tipagem estática em todo o código
- Projeto inicializado com Expo (template blank + TypeScript)
- Código limpo, componentização adequada, estilos com `StyleSheet.create`

---

> **Ideal para posições que valorizam:** React Native, TypeScript, boas práticas de hooks, desenvolvimento orientado por especificação, e experiência com ferramentas de IA no pipeline de desenvolvimento.

## 📄 Licença

Projeto educacional — livre para estudo e referência.
