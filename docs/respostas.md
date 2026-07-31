# Respostas ao Questionário — useEffect em React Native

## Pergunta 1: Diferença entre `[]`, `[var]` e sem deps

**Resposta:**

- **Sem array de dependências:** O efeito executa **após toda renderização**. Se o componente re-renderizar 10 vezes, o efeito roda 10 vezes. Isso pode causar loops infinitos se o efeito modificar estado.

- **Array vazio `[]`:** O efeito executa **apenas uma vez**, quando o componente monta. Equivalente ao `componentDidMount` em classes. Útil para fetch inicial, subscriptions, etc.

- **Array com variáveis `[var]`:** O efeito executa no mount e **sempre que `var` mudar** (comparação por referência `Object.is`). Útil para reações a mudanças de estado/props.

**No exercício:**
- Cenário 1 (fetch) usa `[]` — busca dados apenas no mount
- Cenário 2 (timer) usa `[]` — inicia contagem no mount
- Cenário 3 (debounce) usa `[searchText, posts]` — reage a digitação e novos posts
- Cenário 4 (conectividade) usa `[]` — inicia simulação no mount

---

## Pergunta 2: Quais cenários exigem cleanup?

**Resposta:**

| Cenário | Cleanup obrigatório? | Por quê? |
|---------|---------------------|----------|
| 1. Fetch | ❌ Não obrigatório (✅ recomendado com AbortController) | Fetch é assíncrono mas não contínuo. Sem cleanup não causa vazamento, mas pode causar setState em componente desmontado. |
| 2. Timer | ✅ **Sim** | `setInterval` cria um processo contínuo. Sem `clearInterval`, o timer continua rodando em segundo plano mesmo após desmontar, causando vazamento de memória e updates em componente desmontado. |
| 3. Debounce | ✅ **Sim** | `setTimeout` agenda uma execução futura. Se o usuário digitar novamente antes dos 500ms, o setTimeout anterior precisa ser cancelado com `clearTimeout`. Sem cleanup, múltiplos timeouts se acumulam. |
| 4. Conectividade | ✅ **Sim** | `setInterval` alterna estado continuamente. Sem `clearInterval`, continua rodando após desmontar. |

**Regra geral:** todo efeito que cria um **processo contínuo** (setInterval, subscription, event listener) ou **tarefa futura cancelável** (setTimeout, debounce) DEVE fazer cleanup.

---

## Pergunta 3: O que acontece sem `posts` nas dependências?

**Resposta:**

Se o Cenário 3 (debounce) tiver dependências `[searchText]` (sem `posts`), ocorre um **problema de stale closure**:

```javascript
// ❌ INCORRETO — posts está ausente das deps
useEffect(() => {
  const timer = setTimeout(() => {
    const filtrados = posts.filter(p =>        // ← posts está DENTRO da closure
      p.title.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredPosts(filtrados);
  }, 500);
  return () => clearTimeout(timer);
}, [searchText]);  // ← posts não está aqui!
```

**O que acontece:**
1. Componente monta → fetch busca posts → `posts` recebe os dados
2. Usuário digita → `searchText` muda → efeito roda
3. O `setTimeout` captura o valor de `posts` **do momento em que o efeito foi agendado** (closure)
4. Se `posts` mudar ENQUANTO o timeout está pendente (500ms), o timeout usa o valor **antigo** de `posts`
5. Resultado: o filtro opera sobre dados desatualizados ou até vazios

**Solução:** incluir `posts` nas deps → `[searchText, posts]`. Assim, se `posts` mudar, o timeout anterior é cancelado (cleanup) e um novo é agendado com os dados atualizados.

---

## Pergunta 4: Como provar que o timer para?

**Resposta:**

Método prático com **3 abordagens**:

### 1. Console.log no cleanup
Adicionar ao cenário 2:
```javascript
useEffect(() => {
  const id = setInterval(() => {
    setSeconds(s => s + 1);
  }, 1000);
  return () => {
    clearInterval(id);
    console.log('⏹️ Timer limpo! Componente desmontou.');
  };
}, []);
```
Quando o componente for desmontado, o console mostrará "⏹️ Timer limpo!" e o contador para.

### 2. Botão toggle para montar/desmontar
No `App.tsx`, adicionar um estado que controla se o componente está montado:
```javascript
const [show, setShow] = useState(true);
return (
  <View>
    <Button title={show ? "Esconder" : "Mostrar"} onPress={() => setShow(!show)} />
    {show && <ExercicioUseEffect />}
  </View>
);
```
Ao clicar "Esconder", o componente desmonta. Se o timer parar (contador some e não incrementa em background), está provado.

### 3. React DevTools + Profiler
- Usar React DevTools para verificar que o componente não está mais na árvore
- O Profiler mostra que não há mais re-renderizações do timer após desmontar

**Conclusão:** a combinação do `console.log` no cleanup + botão toggle é a forma mais direta e visível de comprovar.
