# Exercício: useEffect em React Native

Crie um componente de tela única (pode chamar de `ExercicioUseEffect`) que implemente os quatro cenários abaixo, cada um usando um `useEffect` diferente:


## 1. Buscar dados ao montar a tela


Ao abrir a tela, busque uma lista de posts de uma API pública (ex.: `https://jsonplaceholder.typicode.com/posts`). Enquanto os dados carregam, mostre um indicador de carregamento. Se der erro na requisição, mostre uma mensagem de erro. Esse efeito deve rodar apenas uma vez, quando o componente monta.


## 2. Cronômetro com limpeza (cleanup)


Mostre na tela um contador de segundos que aumenta a cada 1 segundo, começando do zero assim que a tela abre. É essencial que esse temporizador seja corretamente encerrado quando o componente for desmontado, para não continuar rodando em segundo plano.


## 3. Busca com debounce


Adicione um campo de texto onde o usuário pode digitar para filtrar os posts pelo título. O filtro não deve ser aplicado a cada letra digitada — espere o usuário parar de digitar por um curto período (por exemplo, meio segundo) antes de atualizar os resultados filtrados. Esse efeito deve depender do texto digitado (e da lista de posts).


## 4. Desafio extra — status de conectividade simulado


Sem usar bibliotecas externas, simule mudanças de conectividade (online/offline) alternando um estado a cada alguns segundos. Quando o status mudar para **"offline"**, exiba um aviso na tela. Lembre-se de limpar esse efeito corretamente também.


---


## Perguntas para reforçar o entendimento


Responda às perguntas abaixo **após implementar** o exercício:


1. Qual a diferença entre não passar array de dependências, passar um array vazio (`[]`) e passar um array com variáveis (`[variavel]`)?
2. Em quais dos quatro cenários acima a função de limpeza (`return` dentro do `useEffect`) é obrigatória? Por quê?
3. O que aconteceria com o filtro do item 3 se você esquecesse de incluir a lista de posts nas dependências?
4. Como você comprovaria, na prática, que o cronômetro do item 2 realmente para quando a tela é fechada?
