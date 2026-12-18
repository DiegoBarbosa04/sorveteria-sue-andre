# Sorveteria Sue Andre 🍨

Site de página única para a Sorveteria Sue Andre: catálogo de sabores com filtros, montagem de pote com cálculo em tempo real, carrinho e formulário de pedido. O carrinho fica salvo no localStorage do navegador, já que não há banco de dados nem servidor.

**Link do site:** https://sorveteria-sue-andre.vercel.app/

## Funcionalidades

- **Cabeçalho** com menu hambúrguer no celular
- **Hero** com boas-vindas, sabor da semana e atalho para montar o pote
- **Catálogo** carregado de sabores.json com selos (Vegano, Zero açúcar) e sabores esgotados
- **Filtro por categoria e busca por nome** funcionando juntos (a busca ignora acentos e maiúsculas: normalizo o texto com normalize("NFD"), removo os acentos com uma expressão regular e comparo tudo em minúsculas para tornar mais fácil achar um item)
- **Monte seu pote:** tamanhos P, M e G com limite de bolas para cada, coberturas opcionais e total em tempo real
- **Carrinho** com lista de potes, remoção e total geral, salvo no localStorage, os dados continuam lá mesmo depois de recarregar a página
- **Formulário de pedido** com validação (campos obrigatórios, e-mail válido, telefone com DDD) e mensagem de confirmação e mensagem de erro caso não cumpra algum requisito
- **Rodapé** com endereço, horário de funcionamento e redes sociais
- Layout responsivo construído usando o conceito de mobile first (usando tela de celular como base) testado em **360, 768 e 1280 px**

## Como rodar

Pré-requisito: Node.js 20 ou superior.

```bash
# instalar as dependências
npm install

# rodar em modo de desenvolvimento
npm run dev

# rodar os testes
npm test

# gerar a versão de produção
npm run build
npm run preview
```

## Tecnologias

- **React** Usei essa tecnologia por conta do meu costume com ela e pelo seu controle de estado já que descrevo qual componente muda atualizando o DOM sozinho. Sem isso, eu iria precisar lembrar de atualizar de forma manual por exemplo o: total, contador de bolas, carrinho etc... Fora a sua divisão de componentes para não repetir código, o React ajuda demais nisso, já que podemos componentizar tudo e deixar nosso código menor e mais simples, passando o que queremos para outros componentes por props.
- **TypeScript** Vi que era opcional, mas implementei para deixar mais robusto e capturar os erros antes de rodar o projeto, fora que fica mais fácil para uma outra pessoa que pegar o código depois já estando tudo tipado e documentado.
- **CSS puro** Eu pensei inicialmente em utilizar o TailwindCSS, mas descartei pelo fato de que ele seria um atalho muito grande e eu queria mostrar o domínio de flexbox, grid e demais propriedades nativas.
- **Vitest** Já é integrado com o vite de forma muito rápida, sem configurar nada e por ser muito parecido com o jest que já usei em outras situações. Testei as regras de negócio (total do pote, limite de bolas, validação do pedido).
- **lucide-react** Decidi por essa biblioteca de ícones para deixar visualmente mais bonito. Porém, me faltaram os ícones das redes que optei por deixar só o texto em vez de adicionar mais código ou pegar externamente.
- **Vercel** Usei esse serviço que já conheço e que já tenho outros projetos nele e era uma das opções. Ele é bem fácil de fazer deploy e depois de subir fica sincronizado automaticamente com os commits a cada vez que envio eles para o repositório.

## Estrutura

```
src/
├── components/   # componentes da interface, cada um com seu CSS
├── hooks/        # useSabores (carrega o JSON) e useCarrinho (estado + localStorage)
├── utils/        # regras de negócio em funções puras + testes
├── types.ts      # tipos compartilhados
└── index.css     # variáveis, reset e estilos globais
```

## Decisões

- **Regras separadas da interface** Separei as regras de negócio da interface: os componentes só usam as funções. Fiz isso para deixar o código mais enxuto, fácil de ler, fácil de dar manutenção e no final me ajudou nos testes, permitindo que eu testasse sem renderizar nada.
- **Valores em centavos** Usei a função nativa do JS para converter os preços. Os preços ficam guardados como inteiros (R$ 12,00 = 1200) para não fazer contas com decimais, que no JavaScript podem dar erro.
- **O total não fica guardado em estado** Ele é calculado direto na renderização a partir do pote, sem useState nem useEffect. Toda vez que o pote muda, o React renderiza de novo e o total sai atualizado.
- **Sabores podem se repetir no pote** Cada sabor tem botões de + e −, então dá para pedir 2 bolas de chocolate. O limite é o número de bolas do tamanho. Ao atingir o limite, os botões de adicionar ficam bloqueados. Consegui fazer muito parecido do que eu já tinha no projeto "travel-website".
- **Trocar para um tamanho menor** Remove as bolas que passam do novo limite, mantendo as primeiras escolhidas evitando um erro que poderia deixar o usuário escolher o maior tamanho, colocar o máximo de bolas e depois voltar para o tamanho menor.
- **O pote precisa de pelo menos 1 sabor** Decisão básica para evitar conflitos, só libera se o usuário passar da primeira etapa que é escolher um pote, depois sabores e etc. (Poderia acontecer do usuário enviar em branco)
- **Validação própria no formulário** Pensei até em usar o react-hook-form, mas não tinha necessidade com poucos campos e foi bom para treinar depois de um tempo só usando essa lib. O funcionamento dos erros é muito parecido quando usei react-hook-form junto com zod. Eles só aparecem depois da primeira tentativa de envio e somem enquanto a pessoa corrige.
- **Mobile first** Os estilos base são para o celular que é por onde as pessoas mais acessam hoje em dia e as media queries só acrescentam layout para telas maiores.

## Acessibilidade

- HTML semântico: header, nav, main, section, footer, address, fieldset com legend, dl (alguns eu já havia esquecido como o fieldset e dl e foi bom para relembrar)
- Navegação completa pelo teclado, com contorno de foco visível
- Menu hambúrguer com aria-expanded e aria-controls
- Botões só com ícone tem aria-label (exemplo: Adicionar uma bola de Morango)
- Mudanças importantes são anunciadas por leitores de tela (aria-live, role="status"): total, limite de bolas, resultado da busca, confirmação do pedido
- Campos com erro usam aria-invalid e aria-describedby, e o foco vai para o primeiro campo com erro
- Respeita prefers-reduced-motion

## Testes

```bash
npm test
```

40 testes em `src/utils/`, cobrindo:

- Preço de cada tamanho e soma das coberturas
- Limite de bolas, sabor repetido e sabor esgotado
- Remoção de uma única bola e troca de tamanho
- Total do carrinho
- Validação de nome, telefone, e-mail e endereço, e a máscara do telefone

## Dificuldades

- **Imagens:** Fui perceber depois que uma das imagens que escolhi no Unsplash era do Unsplash+. Foi a primeira vez que usei ele, normalmente eu sempre colocava localmente nos projetos sem banco, mas resolvi trocando por uma gratuita.
- **Acessibilidade** Tive dificuldades por nunca ter focado nessa parte nos projetos que fiz, não tinha dado atenção para essa parte, então tive que relembrar muita coisa e aprender coisas novas como aria-live, role, aria-invalid. Tudo isso para deixar bem acessível e foi um bom aprendizado.
- **Não usar libs** Fiquei acostumado a usar libs para algumas coisas como o react-hook-form, tailwind para estilização, zod para validações e você meio que esquece um pouco como fazer nativamente, no CSS precisei consultar algumas propriedades que não usava há tempos, mas consegui passar por isso e foi bom relembrar a base.

## Melhorias futuras

- Enviar o pedido para uma API de verdade, com estado de carregamento e de erro
- Usar imagens locais para não depender de links externos, pois se esse link deixar de existir a imagem no site quebra.
- Usar React Hook Form + Zod se o formulário crescer: um schema só já geraria os tipos e as validações, é muito bom quando já usamos TS
- Mostrar o total do pote fixo na tela do celular enquanto a pessoa escolhe (No celular percebi que quando estamos montando o pedido não dá para ver o valor, ideal é que ficasse visível para o usuário, simplificando ao máximo e diminuindo a chance dele se perder ao fazer o pedido)
- Montagem do pedido, carrinho e confirmação em uma seção: Apenas troca conforme o usuário completa as etapas (Seguindo padrão de apps usados hoje em dia como iFood por exemplo)
- Painel admin: Um painel com CRUD para o dono da sorveteria cadastrar sorvetes, mudar preços, alterar os que já existem sem ter que mexer diretamente no código e também daria para ver os pedidos feitos.
