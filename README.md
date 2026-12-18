Cultura do Seridó - Projeto de Autoria Web

1. Identificação do Projeto e do Grupo

- Nome do site: Cultura do Seridó
- Tema: Tradições culturais, gastronomia, festas populares e literatura de cordel da região do Seridó potiguar, com destaque para a cidade de Caicó - RN.
- Finalidade: Apresentar e valorizar a identidade histórica e cultural do Seridó por meio de um portal informativo, responsivo e interativo desenvolvido na disciplina de Autoria Web.
- Integrantes do grupo:
  - Maria Sofia- Responsável por: index.html e style.css
  - Felipe Fagner- Responsável por: culinaria.html, style.css e script.js
  - Isabelly Oliveira - Responsável por: festas.html e style.css
  - Nayara Lucia - Responsável por: cordel.html, style.css e script.js
  - Turma / Disciplina: Informática para internet - Autoria Web

2. Lista de Páginas e Organização dos Arquivos

Todos os arquivos estão organizados na pasta raiz do projeto para facilitar o carregamento relativo entre páginas, folhas de estilo, scripts e imagens:

- index.html: Página inicial de boas-vindas, apresentando o contexto geral da cultura seridoense e a foto do Arco do Triunfo (arco.jpg).
- culinaria.html: Página dedicada aos pratos típicos de Caicó (arroz de leite com carne de sol, feijão verde com manteiga da terra, queijos, doce de leite, bolacha e filhós) e painel interativo de dica gastronômica.
- festas.html: Página sobre as principais celebrações da cidade (Festa de Sant'Ana e São João) e sua importância cultural e econômica.
- cordel.html: Página sobre a literatura de cordel no Seridó, trazendo um folheto poético interativo e cartões explicativos sobre xilogravura e métrica.
- style.css: Folha de estilos única compartilhada por todas as páginas, garantindo padronização visual, responsividade e acessibilidade.
- script.js: Arquivo JavaScript responsável pelas interações de personalização visual dos painéis nas páginas culinaria.html e cordel.html.
- Arquivos de imagem: arco.jpg, arrozdeleite.jpeg, feijaoverde.jpeg, queijocoalho.jpeg, queijodemanteiga.jpeg, docedeleite.jpeg, bolacha.jpeg, filhoscommel.jpeg, festa-santana.jpg, sao-joao.jpg, xilogravura.jpg e cordel-folhetos.jpg.

3. Instruções para Abrir o Projeto e Localizar as Interações

1. Baixe ou extraia a pasta completa do projeto mantendo todos os arquivos (.html, .css, .js e imagens) no mesmo diretório.
2. Dê um duplo clique no arquivo index.html para abri-lo em qualquer navegador moderno (Google Chrome, Firefox, Edge ou Safari).
3. Utilize o menu de navegação no topo da página para acessar as outras abas.
4. As interações em JavaScript estão localizadas em duas páginas:
   - Na página culinaria.html, na seção "Personalize a Dica Gastronômica".
   - Na página cordel.html, na seção "Leitura Interativa de Cordel".

4. Localização dos Recursos de Layout no CSS (style.css)

- Flexbox:
  - nav ul (style.css): Organiza os links do menu de navegação horizontalmente, centralizados, com espaçamento de 30px (gap: 30px) e quebra de linha automática (flex-wrap: wrap).
  - .controles-painel (style.css, usado em culinaria.html e cordel.html): Alinha o rótulo, o seletor de cores e os botões de ação lado a lado com gap: 12px.
  - .grade-festas e .cartao-festa (style.css, usado em festas.html e cordel.html): Organiza os cartões informativos lado a lado com flex: 1 1 300px e max-width: 480px, alternando para coluna única (flex-direction: column) em telas menores que 600px.

- Float e Clear:
  - .img-flutuante (style.css, usado em culinaria.html): Faz as imagens flutuarem à esquerda do texto (float: left) com margem direita de 20px.
  - .img-flutuante-direita (style.css, usado em culinaria.html): Faz as imagens flutuarem à direita do texto (float: right) com margem esquerda de 20px.
  - .limpar-float (style.css, usado nos parágrafos finais de cada bloco em culinaria.html): Aplica clear: both para encerrar a flutuação das imagens e impedir que o próximo bloco invada o espaço anterior.

- Posicionamento Relativo e Absoluto:
  - #painel-alvo e .etiqueta-destaque (style.css, usado em culinaria.html e cordel.html): O painel recebe position: relative para servir de referência, enquanto a etiqueta recebe position: absolute com top: -13px e left: 20px, ficando sobreposta na borda superior esquerda do cartão.
  - .cartao-festa e .etiqueta-festa (style.css, usado em festas.html e cordel.html): O cartão atua como container relativo (position: relative) e a etiqueta de categoria fica fixada no topo esquerdo com position: absolute (top: -13px e left: 20px).

5. Descrição das Interações (script.js)

O script utiliza a verificação condicional if (painelAlvo) para garantir que os eventos sejam registrados apenas nas páginas que possuem o componente interativo (culinaria.html e cordel.html), evitando erros no console em index.html e festas.html.

- Interação 1 - Alteração da cor de fundo:
  - Controle: <select id="seletor-fundo">
  - Evento: change
  - Função: alterarCorFundo()
  - Alvo: <article id="painel-alvo">
  - Propriedade alterada: painelAlvo.style.backgroundColor (recebe o valor hexadecimal da opção selecionada no select).

- Interação 2 - Destaque de leitura do texto:
  - Controle: <button id="btn-destaque">
  - Evento: click
  - Função: destacarTexto()
  - Alvo: <article id="painel-alvo">
  - Propriedades alteradas: painelAlvo.style.color e painelAlvo.style.fontSize.

- Interação 3 - Restauração das configurações originais:
  - Controle: <button id="btn-restaurar">
  - Evento: click
  - Função: restaurarPadrao()
  - Alvo: <article id="painel-alvo"> e <select id="seletor-fundo">
  - Propriedades alteradas: painelAlvo.style.backgroundColor, painelAlvo.style.color, painelAlvo.style.fontSize e seletorFundo.value.

6. Valores Iniciais e de Destaque do Componente Interativo

- Valores iniciais (definidos nas constantes do script.js e no style.css):
  - Cor de fundo (FUNDO_INICIAL): #FFFFFF (Branco)
  - Cor do texto (TEXTO_INICIAL): #333333 (Cinza escuro)
  - Tamanho da fonte no CSS inicial (#painel-alvo): 18px
  - Tamanho da fonte restaurado pelo JS (FONTE_INICIAL): 16px

- Valores aplicados no modo destaque (função destacarTexto):
  - Cor do texto: #8C492E (Marrom terroso, cor principal da identidade visual do site)
  - Tamanho da fonte: 20px

- Opções de cores disponíveis no seletor:
  - #FFFFFF (Branco Padrão)
  - #F3E9D5 (Areia do Seridó / Papel Envelhecido)
  - #FEF3C7 (Dourado Manteiga, em culinaria.html) / #E3F2FD (Azul Claro, em cordel.html)
  - #DCFCE7 (Verde Feijão, em culinaria.html) / #E8F5E9 (Verde Suave, em cordel.html)

7. Divisão de Tarefas e Evolução do Projeto

- Partes reaproveitadas da etapa anterior:
  - A estrutura semântica do cabeçalho (<header>), barra de navegação (<nav>), rodapé (<footer>), paleta de cores (#8C492E, #F3E9D5, #D9A441 e #344A38) e a página inicial (index.html) foram mantidas como base visual unificada.

- Mudanças realizadas nesta etapa:
  - Unificação dos estilos de todas as páginas em um único arquivo style.css sem regras duplicadas.
  - Criação da página culinaria.html utilizando float e clear para diagramação das fotos dos pratos típicos.
  - Criação das páginas festas.html e cordel.html reaproveitando as classes de grade Flexbox (.grade-festas e .cartao-festa).
  - Implementação de acessibilidade com aria-label na navegação, textos alternativos (alt) em todas as imagens e foco visível (:focus e :focus-visible) para navegação via teclado.
  - Desenvolvimento do arquivo script.js para manipulação dinâmica do DOM nas páginas de Culinária e Cordel.

8. Registro de Testes e Correções

- Testes de interação:
  - Testamos todas as opções do seletor de cores, o botão de destaque e o botão de restauração em culinaria.html e cordel.html.
  - Dificuldade encontrada: Ao clicar em "Destacar Texto" e depois em "Restaurar Padrão", o seletor de cor permanecia marcando a última cor escolhida caso o usuário não mexesse nele. Correção: Adicionamos a linha seletorFundo.value = FUNDO_INICIAL dentro da função restaurarPadrao() para sincronizar o campo select com o estado inicial.
  - Outra verificação feita: Nas páginas index.html e festas.html, como não existe o elemento #painel-alvo, o script poderia gerar erro de elemento nulo. Correção: Envolvemos os addEventListener dentro do bloco condicional if (painelAlvo).

- Testes em duas larguras de janela:
  - Largura Desktop (1280px): O container main fica centralizado dentro do limite de max-width: 1100px. Os cartões de festas e cordel ficam alinhados lado a lado, e as imagens flutuantes em culinaria.html exibem os textos ao lado sem sobreposição.
  - Largura Mobile (375px / abaixo de 600px): O menu de navegação quebra linha corretamente com flex-wrap: wrap. A media query @media (max-width: 600px) ajusta .grade-festas para coluna única, garantindo que os cartões ocupem 100% da largura sem gerar barra de rolagem horizontal.
  - Dificuldade encontrada no mobile: O padding lateral do #painel-alvo deixava os versos do cordel muito estreitos em telas pequenas. Correção: Reduzimos o preenchimento interno para padding: 35px 18px 20px 18px e a fonte para 16px dentro da media query de 600px.

9. Uso de IA e Outras Fontes de Apoio

- Fontes de consulta: Documentação oficial MDN Web Docs (para revisão de propriedades de Flexbox, posicionamento CSS e eventos DOM em JavaScript) e conteúdos culturais regionais sobre a história e gastronomia de Caicó.
- Uso de Inteligência Artificial: Utilizamos ferramenta de IA como apoio na revisão da organização do arquivo style.css (remoção de trechos duplicados), na estruturação textual dos parágrafos descritivos sobre culinária e cordel e na formatação deste arquivo README.md.
- Revisão do grupo: Todos os integrantes testaram localmente os códigos gerados, ajustaram os nomes dos arquivos de imagem conforme os arquivos reais salvos na pasta, adaptaram as cores do seletor de fundo ao tema de cada página e validaram o funcionamento responsivo no navegador.