## 1. Qual a diferença entre display: flex e display: grid? Qual você usou no catálogo de sabores e por quê?

A principal diferença é que o Flexbox organiza em uma direção (linha ou coluna) e o Grid organiza em duas (linhas e colunas ao mesmo tempo). Usei o Grid porque os cards precisam ficar alinhados em linhas e colunas, que é a principal diferença que citei antes, e o número de colunas muda sozinho com a largura, sem media query, totalmente dinâmico. Nos botões de filtro e no contador de + e − usei Flexbox, porque são elementos em uma única linha, sendo perfeito para Flexbox.

## 2. Qual a diferença entre var, let e const?

`var` quase não é mais usado, e ele não respeita o bloco. Uma variável criada com `var` dentro de um `if` ou de um `for` continua existindo fora dele e no resto da função, diferente de `let` e `const`, que só existem dentro de `{}`. `let` serve para variáveis que precisam ser reatribuídas e o `const` não pode ser reatribuído. Mas, se ele guarda um array ou objeto, o conteúdo pode mudar: dá para fazer `lista.push(item)`, só não dá para fazer, por exemplo, `lista = outraLista`.

## 3. O que é o DOM? Explique como seu código atualiza o total do pote sem recarregar a página.

Quando o navegador lê o HTML, ele monta uma árvore de objetos (árvore do DOM), em que cada tag vira um "nó" com pai e filhos (`<main>` contém `<section>`, que contém `<h2>` etc.). Essa árvore de elementos é o DOM. O que aparece na tela é um desenho dela, e o JavaScript consegue ler e alterar esses nós. Quando um nó muda, a tela muda, sem recarregar a página.

No meu projeto, o total do pote não fica guardado em lugar nenhum. Ele é calculado a partir do estado do pote. Quando a pessoa clica no "+" de um sabor, a função `adicionarBola` cria um pote novo com a bola a mais, e o `setPote` salva esse pote no estado. Como o estado mudou, o React renderiza novamente o componente e, nessa renderização, o `calcularTotalPote(pote)` roda outra vez com o pote atualizado e gera o novo valor. Em seguida, o React compara o resultado com o da renderização anterior e altera no DOM só o que mudou, que no caso é o texto do total e o número do contador daquele sabor.

## 4. Qual a diferença entre == e === em JavaScript?

`==` converte os tipos antes de comparar, e `===`, que é o mais usado, compara valor e tipo, evitando problemas. Por exemplo: `"7" == 7` retorna `true`, porque o JS converte `"7"` em number antes de comparar. Já `"7" === 7` retorna `false`, porque não há conversão e os tipos são diferentes: um é string e o outro é number.

## 5. O que significa "mobile first" e como você aplicou isso no projeto?

Mobile first, como o nome já diz, é mobile primeiro: fiz toda a base para celular e adaptei com media query para as telas maiores. No CSS, os estilos que ficam fora de qualquer media query são os do celular, e eu uso `@media (min-width: 768px)` (e `1024px` no rodapé) para acrescentar o layout das telas maiores. O `min-width` quer dizer "a partir desta largura, aplique isto". Num projeto feito primeiro para desktop, seria o contrário, com `max-width` para desfazer o layout grande nas telas pequenas. No projeto, por exemplo, a partir de 768 px o menu hambúrguer some e os links aparecem direto no cabeçalho, e o catálogo vai de 1 coluna no celular até 4 no desktop.

## 6. Que cuidados você tomou para que uma pessoa usando só o teclado consiga montar um pote?

Foi uma dificuldade essa parte de acessibilidade, mas usei elementos nativos e semânticos do HTML em vez de `div` com `onClick`. Um `<button>`, um `<input type="radio">` ou um `<input type="checkbox">` já entram na ordem do Tab e respondem ao teclado sozinhos, sem código extra.

O tamanho do pote é escolhido com radios: o Tab entra no grupo e as setas trocam entre P, M e G. Cada sabor tem os botões + e −, que funcionam com Enter ou Espaço e são navegados com Tab. Como esses botões só têm ícone, coloquei um `aria-label` (por exemplo, "Adicionar uma bola de Morango") para o leitor de tela dizer o que cada um faz. Quando o pote enche ou o sabor está indisponível, o botão fica `disabled` e o Tab pula ele. As coberturas são checkboxes, marcados com Espaço, e o botão "Adicionar ao pedido" é ativado com Enter.

Para a pessoa não se perder, todo elemento focado mostra um contorno visível (`:focus-visible`), e o total e o aviso de limite de bolas usam `aria-live`, então o leitor de tela anuncia quando eles mudam.
