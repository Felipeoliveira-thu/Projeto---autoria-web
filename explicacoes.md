Explicações individuais 
### Integrante 1: Maria Sofia

Minha contribuição: Fiquei responsável pela criação da página inicial do site, pela organização do conteúdo de apresentação e pelo desenvolvimento da base do CSS compartilhado entre as páginas.

Arquivo e trecho/seletor:
index.html: cabeçalho, menu de navegação, conteúdo principal e rodapé.
style.css: configurações gerais, cores, fontes, espaçamentos e menu Flexbox.

Decisão de HTML ou CSS e seu efeito: Utilizei o Flexbox no menu de navegação para organizar os links horizontalmente, centralizando os elementos e mantendo um espaçamento uniforme entre eles. Também defini uma identidade visual com cores inspiradas na cultura do Seridó.

Interação que consigo explicar:
Na minha página, o menu utiliza links HTML com a tag a e o atributo href, permitindo navegar entre as quatro páginas do site.

Teste ou problema investigado:
Verifiquei a organização do menu e a aparência da página em duas larguras de janela, observando se os elementos permaneciam organizados e legíveis.

O que foi observado e o que foi corrigido:
Preencher após realizar os testes, registrando os resultados realmente observados e as correções realizadas.

### Integrante: Felipe Fagner

Minha contribuição: Desenvolvi integralmente a página culinarias.html apresentando as iguarias típicas de Caicó (arroz de leite com carne de sol, feijão verde e manteiga da terra, queijo de coalho e de manteiga, doce de leite artesanal, bolacha de Caicó e filhós com mel de engenho). Além disso, implementei os estilos correspondentes no css/style.css (layout com float/clear e o cartão interativo com position: relative/absolute) e desenvolvi o código de manipulação do DOM em js/script.js para o componente interativo "Dica Gastronômica".

Arquivo e trecho/seletor:

HTML: culinarias.html (seções .apresentacao, .bloco-culinaria, barra .controles-painel e cartão alvo #painel-alvo).

CSS: css/style.css (seletores .img-flutuante, .img-flutuante-direita, .limpar-float, #painel-alvo e .etiqueta-destaque).

JavaScript: js/script.js (seleção com document.querySelector e funções alterarCorFundo, destacarTexto e restaurarPadrao).

Decisão de HTML ou CSS e seu efeito: Na apresentação dos pratos em culinarias.html, utilizei alternadamente float: left (.img-flutuante) e float: right (.img-flutuante-direita) nas imagens para que os textos e listas contornassem as fotos, tornando a leitura mais dinâmica. Em cada bloco, apliquei clear: both (.limpar-float) no parágrafo de encerramento para interromper a flutuação e garantir que a seção seguinte começasse alinhada abaixo da imagem, evitando sobreposição. Também usei position: relative no #painel-alvo e position: absolute na .etiqueta-destaque para posicionar o selo "SABOR DO SERIDÓ" na borda superior do cartão sem deslocar o texto interno.

Interação que consigo explicar: Na página culinarias.html, a interação ocorre em três controles conectados pelo arquivo js/script.js:

Cor de fundo: O elemento <select id="seletor-fundo"> dispara o evento change, chamando a função alterarCorFundo(), que lê seletorFundo.value e modifica painelAlvo.style.backgroundColor.

Destaque de texto: O botão <button id="btn-destaque"> dispara o evento click, chamando destacarTexto(), que altera painelAlvo.style.color para #8C492E e painelAlvo.style.fontSize para 20px, preservando o fundo escolhido.

Restauração: O botão <button id="btn-restaurar"> dispara o evento click, chamando restaurarPadrao(), que retorna backgroundColor (#FFFFFF), color (#333333), fontSize (16px) e seletorFundo.value aos valores iniciais.

Teste ou problema investigado: Realizei dois testes principais durante o desenvolvimento:

Ao inserir as imagens dos pratos em culinarias.html, tentei inicialmente usar links copiados diretamente de postagens do Instagram, TikTok e Facebook no atributo src.

Ao carregar o js/script.js nas outras páginas do site que não possuem o #painel-alvo, verifiquei o console do navegador para checar possíveis erros de execução.

O que foi observado e o que foi corrigido:

Nas imagens, observei que elas não carregavam (exibindo apenas o texto alternativo alt), pois os links apontavam para páginas HTML completas das redes sociais e não para arquivos de imagem diretos, além de sofrerem bloqueio externo. Corrigi salvando as sete imagens localmente na pasta imagens/ em formato .jpeg (ex: imagens/arrozdeleite.jpeg e imagens/bolacha.jpeg) e atualizando os atributos src para caminhos relativos.

No JavaScript, para evitar erros de elemento nulo (null) nas páginas sem o componente interativo, adicionei a verificação condicional if (painelAlvo) antes de registrar os eventos com addEventListener.

### Integrante 3: Isabelly Oliveira
1. Estrutura do HTML (`festas.html`)

Cabeçalho e Navegação (`<header>` e `<nav>`)
Utilizei a tag `<header>` para criar o topo padrão do site, mantendo a mesma identidade visual das outras páginas com o título principal (`<h1>`) e o subtítulo.
Dentro do `<nav>`, adicionei o atributo `aria-label="Menu Principal"` para melhorar a acessibilidade e usei uma lista não ordenada (`<ul>`) com os links para navegar entre as abas.
No link da página atual (`festas.html`), apliquei a classe `class="ativo"` para destacar visualmente em qual página o usuário está no momento.

Conteúdo Principal e Semântica (`<main>`, `<section>` e `<article>`)
Introdução e Conclusão:Dividi a página em blocos usando `<section class="apresentacao">` para manter o mesmo padrão de caixas brancas arredondadas do resto do site. A primeira seção introduz as celebrações de Caicó e a última explica a importância cultural e econômica delas.
Cartões das Festas:Para apresentar a **Festa de Sant'Ana** e o **São João**, criei uma `<div>` com a classe `.grade-festas` agrupando dois elementos `<article class="cartao-festa">`. Escolhi a tag `<article>` porque cada cartão funciona como um bloco de conteúdo independente.
Etiquetas e Imagens: Em cada cartão, coloquei um `<span>` com a classe `.etiqueta-festa` para destacar a categoria/época da festa e uma tag `<img>` com o atributo `alt` preenchido descrevendo a cena para acessibilidade.

2. Estilização com CSS (`style.css`)

Reset e Identidade Visual
Comecei o arquivo zerando `margin` e `padding` e aplicando `box-sizing: border-box` no seletor universal (`*`) para ter controle total sobre o tamanho dos elementos sem que as bordas estourassem a largura.
Escolhi uma paleta de cores que remete ao sertão e à cultura do Seridó:
Fundo da página (`#F3E9D5`): Tom bege claro para deixar a leitura confortável.
Cabeçalho, títulos e bordas (`#8C492E`): Tom terroso/marrom avermelhado.
Destaques e hover (`#D9A441`): Dourado que lembra o sol da região.
Rodapé e etiquetas (`#344A38`):Verde escuro representando a vegetação e trazendo contraste.

Layout com Flexbox (`.grade-festas` e `.cartao-festa`)
Usei `display: flex` junto com `flex-wrap: wrap` na classe `.grade-festas` para colocar os cartões da Festa de Sant'Ana e do São João lado a lado, com espaçamento de `25px` (`gap: 25px`) entre eles.
Nos cartões (`.cartao-festa`), defini `flex: 1 1 300px` e `max-width: 480px` para que os dois fiquem com tamanhos proporcionais e se ajustem automaticamente ao espaço da tela.
Nas imagens dos cartões, utilizei `object-fit: cover` com altura fixa de `230px` para evitar que as fotos ficassem distorcidas ou com alturas diferentes.

Posicionamento de Etiquetas (`position: relative` e `absolute`)
Para fazer as etiquetas ("Patrimônio" e "Junho") ficarem presas na borda superior de cada cartão, apliquei `position: relative` no `.cartao-festa` e `position: absolute` com `top: -13px` e `left: 20px` na `.etiqueta-festa`. Assim, a etiqueta fica posicionada tomando o cartão como referência.

Acessibilidade e Responsividade
Navegação por teclado:Configurei `:focus` e `:focus-visible` nos links, botões e seletores para criar uma borda dourada (`outline: 3px solid #D9A441`) quando o usuário navega usando a tecla `Tab`.
Adaptação para celular (`@media`): Criei uma Media Query para telas de até `600px` (`@media (max-width: 600px)`), mudando a direção do Flexbox para coluna (`flex-direction: column`) para que os cartões fiquem um abaixo do outro ocupando `100%` da largura no celular.

### Integrante 4: Nayara Lucia

1. Estrutura do HTML (cordel.html)

Cabeçalho, Navegação e Scripts (<head>, <header> e <nav>)
- No <head>, conectei a folha de estilos (style.css) e o arquivo JavaScript (script.js) utilizando o atributo defer para garantir que o script só seja executado depois que toda a estrutura HTML for carregada.
- Mantive o cabeçalho (<header>) padrão do projeto para dar unidade visual ao site e utilizei <nav aria-label="Menu Principal"> pensando na acessibilidade.
- No link cordel.html, apliquei a classe class="ativo" para indicar ao usuário em qual página ele está navegando.

Leitura Interativa e Painel do Folheto
- Controles de Personalização (.controles-painel): Criei uma barra de ferramentas com um seletor (<select id="seletor-fundo">) associado a um <label> para escolher a cor do papel do cordel, além de dois botões (#btn-destaque e #btn-restaurar) com type="button" para permitir que o JavaScript altere o visual da leitura sem recarregar a página.
- O Folheto (<article id="painel-alvo">): Escolhi a tag <article> para representar o folheto de cordel por ser uma obra literária independente dentro da página. Dentro dele, usei <span class="etiqueta-destaque"> para o rótulo superior e a tag <br> ao final de cada verso para preservar a quebra de linha exata das sextilhas (estrofes de seis versos).

Cartões dos Elementos do Cordel
- Reaproveitei a estrutura de grade (.grade-festas e .cartao-festa) para apresentar dois pilares do cordel: Xilogravura e Métrica e Rima. Cada cartão conta com uma etiqueta de categoria (.etiqueta-festa) e uma imagem com texto alternativo (alt) descritivo para leitores de tela.

2. Estilização com CSS (style.css)

Reset, Cores e Identidade Regional
- Iniciei o CSS zerando margens e preenchimentos (margin: 0; padding: 0) e aplicando box-sizing: border-box no seletor universal (*) para evitar problemas de cálculo de largura.
- Utilizei uma paleta inspirada na cultura do Seridó: fundo bege (#F3E9D5) para conforto visual, marrom terroso (#8C492E) no topo, títulos e bordas, dourado (#D9A441) nos destaques e verde escuro (#344A38) no rodapé e etiquetas.

Estilização do Painel Interativo (#painel-alvo e .controles-painel)
- Controles: Usei display: flex e flex-wrap: wrap na .controles-painel para alinhar o seletor de cores e os botões lado a lado, quebrando linha automaticamente em telas menores. Também adicionei transition e :hover para dar resposta visual ao passar o mouse.
- Visual de Folheto: No #painel-alvo, limitei a largura (max-width: 550px), centralizei na tela (margin: 25px auto) e utilizei fonte serifada (Georgia) em itálico com maior espaçamento entre linhas (line-height: 1.8) para simular a tipografia tradicional de um folheto impresso. Também preparei a classe .destacado para aumentar a fonte e destacar a borda quando o usuário ativa o modo de leitura.

Posicionamento de Etiquetas (position: relative e absolute)
- Para fazer as etiquetas ("Folheto do Seridó", "Arte Visual" e "Poesia Oral") ficarem sobrepostas na borda superior dos blocos, apliquei position: relative nos elementos pais (#painel-alvo e .cartao-festa) e position: absolute com top: -13px e left: 20px nas etiquetas.

Flexbox, Acessibilidade e Responsividade
- Grade de Cartões: Usei display: flex com flex-wrap: wrap na .grade-festas e flex: 1 1 300px nos cartões para deixá-los alinhados lado a lado. Nas imagens, apliquei object-fit: cover para manter a proporção sem distorcer.
- Acessibilidade: Configurei :focus e :focus-visible com contorno dourado (outline: 3px solid #D9A441) para facilitar a navegação pelo teclado usando a tecla Tab.
- Responsividade (@media): Para telas de até 600px, ajustei o layout para coluna (flex-direction: column) e reduzi o espaçamento interno do folheto para que a leitura continue confortável no celular.