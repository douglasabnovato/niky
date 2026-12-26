# Histórico do README

Trechos que saíram do README em 25/12/2026, sem mudança no texto. O estado atual está no README e no [MVP.md](MVP.md).

## Estado e próximos passos (ciclo de 15/11/2026)

**Site publicado:** https://niky.onrender.com responde HTTP 200 em 16/11/2026, 00h11 (horário de Brasília, `curl`), mas serve um build antigo (título "Nikey", de 2025), e a API ainda não foi publicada. Para ver o estado atual, rode localmente (seção "Como executar"). Publicar é do responsável ([#21](https://github.com/douglasabnovato/niky/issues/21)), com o passo a passo em [docs/DEPLOY.md](DEPLOY.md).

**O que foi feito** (na sprint `developer-sprint-2026-11-12`; chegou à `main` pelo [PR #30](https://github.com/douglasabnovato/niky/pull/30), mesclado em 16/11/2026)

- [PR #32](https://github.com/douglasabnovato/niky/pull/32) (15/11/2026): teste Playwright do fluxo principal no navegador, com a API real e axe (tema claro; o app não tem tema escuro próprio), e job `e2e` no CI; contraste do botão "Tentar novamente" corrigido (o axe achou 3,39:1); foco na mensagem depois de excluir uma linha; Bootstrap 5.3.9; `MVP.md` conferido contra a régua (antes, 7 de 10 com evidência real); `DEPLOY.md` revisto.
- [PR #27](https://github.com/douglasabnovato/niky/pull/27) (09/11/2026): teste do fluxo nas duas ordens da lista ([#20](https://github.com/douglasabnovato/niky/issues/20)), tabelas roláveis com foco, aviso ao sair com alterações não salvas.
- [PR #31](https://github.com/douglasabnovato/niky/pull/31) (10/11/2026): registro da `main` protegida pelo responsável, com o ruleset `principal-protegida` ([#22](https://github.com/douglasabnovato/niky/issues/22)).

**O que queremos fazer**

- [#24](https://github.com/douglasabnovato/niky/issues/24) Mostrar o total por frequência no resumo.
- [#28](https://github.com/douglasabnovato/niky/issues/28) Salvar o resumo na API.
- [#35](https://github.com/douglasabnovato/niky/issues/35) Migrar a API para o Express 5 e [#36](https://github.com/douglasabnovato/niky/issues/36) atualizar a Testing Library e o jsdom: feitas em 18/11/2026 no PR #43 (`feature/2026-11-18` → `developer-sprint-2026-11-19`); fecham quando a sprint chegar à `main`.
- Com o responsável: [#21](https://github.com/douglasabnovato/niky/issues/21) publicar no Render, [#23](https://github.com/douglasabnovato/niky/issues/23) executar a Lambda, [#34](https://github.com/douglasabnovato/niky/issues/34) exigir o job `e2e` no ruleset. Já cumpridas, para fechar: [#22](https://github.com/douglasabnovato/niky/issues/22) (ruleset), [#29](https://github.com/douglasabnovato/niky/issues/29) (sprint na `main`) e [#33](https://github.com/douglasabnovato/niky/issues/33) (alertas do Dependabot ligados, 0 abertos).

**Onde está a documentação**

- [docs/MVP.md](MVP.md): estado de cada critério, com comando, data e resultado.
- [docs/PLANO-DE-ACAO.md](PLANO-DE-ACAO.md): seção "Ciclo de 15/11/2026", com pesquisa e backlog.
- [docs/DEPLOY.md](DEPLOY.md): publicação no Render, clique a clique.

### ✅ Requisitos

- [x] Um repositório no GitHub onde subirá todo código das funcionalidades desenvolvidas e os
arquivos SQL gerados.
- [ ] Uma conta em uma plataforma de aplicação gratuita de sua preferência, onde você publicará as APIs que criar. *(API pronta em `api/`; falta publicar)*
- [ ] Uma conta gratuita para construir uma fila SQS. *(código e roteiro em `lambda/sqs-logger/`)*

### 🎨 Tarefas Frontend

6. Criar o layout a seguir

![Design](../.github/item-6-design.jpg)

  - [x] a. considerando o padrão Bootstrap de divisão em 12 colunas, respeitando os espaçamentos descritos na imagem
  - [x] b. demais espaçamentos, alturas e larguras dos objetos podem ser aplicados conforme o seu bom senso 
  - [x] c. OBJETIVO: Analisar a sua capacidade de converter layouts entregues pela equipe de produtos em telas de sistema
  - [x] d. Utilizar react para construir o design.

9. Faça uma análise crítica do protótipo do item 6 do frontend 

- [x] a. indique pontos de melhoria do layout apresentado. 
  - [x] 1. ajustar a aplicação para ocupar a tela inteira aonde estiver sendo exibida
  - [x] 2. na navbar, a barra de pesquisa ficaria mais interessante alinhado a direita
  - [x] 3. nas tabelas, seria mais confortável com o mesmo design, sugiro algo como a categoria
  - [x] 4. na tabela de categoria, inserir as linhas horizontais para os registros
  - [ ] 5. na tabela de categoria, completaria o crud da tabela. Inserir uma coluna com as ações de deleção e update, adicionaria um botão para adicionar registro.
  - [x] 6. na tabela de resumo, remover as cores das linhas, remover o negrito do texto dos registros
  - [x] 7. na tabela de resumo, os botões devem seguir o mesmo design, ambos com icon ou ambos sem icon.
  - [x] 8. na tabela de resumo, as funcionalidades dos botões deveriam ser revisadas já que são duas afirmativas
  - [x] 9. a principal cor é a da navbar. partindo que é uma boa cor, os botões devem ter cores marcantes primary e secondary. Seguindo o material design lite, apliquei esse azul como primary e então gerei a segunda cor de contraste.
  - [x] 10. aplicando o comportamento de responsividade, caso a tela for maior que max-width, então centralizar ambas tabelas. A navbar seguiria com width 100% mas a barra de busca seguiria alinhada com as tabelas.
  - [x] 11. aplicando o comportamento de responsividade, caso a tela ficasse menor que o min-width, então, a tabela resumo iria para debaixo da tabela categoria com uma margin e ambas ficariam com width 100% dessa tela (tablet, smartphone)
  - [ ] 12. uma alternativa interessante é colocar uma funcionalidade em cada rota, ou seja, criar uma aba para categorias e uma outra aba para resumo. Na aba categoria, um crud de categoria. Na aba resumo, um crud também.
- [x] b. Exemplo: Cores, espalhamentos, tamanho de fonte, alinhamento de objetos e texto, larguras, etc.
- [x] c. OBJETIVO: Analisar seu senso crítico e capacidade de colaborar com o fluxo produtivo como um todo.

10.   Usando o layout criado, no “gestor de categorias”, implemente javascripts que permitam:

- [x] a. Ao clicar em um dos ícones “lixeira” presentes nas linhas de categoria, a mensagem de confirmação: “Deseja excluir essa categoria?” seja exibida. 
- [x] b. Se o usuário confirmar a exclusão, a linha onde o botão está posicionado seja removida;
- [x] c. Uma mensagem de erro seja disparada se a frequência informada no combo da linha que está sendo excluída for igual a “mensal”;
- [x] d. OBJETIVO: Testar sua capacidade em implementar ações no lado do cliente.

### 🚀 Tarefas Backend

**Definições**: A modelagem de dados consiste em criar um diagrama simplificado de um sistema de software e dos seus elementos de dados. Isso é feito usando texto e símbolos para representar os dados e como eles fluem. Os modelos de dados são fluxograma que ilustram as entidades de dados, seus atributos e os relacionamentos entre as entidades. 

1. Proponha um modelo de dados e o represente em um DER (diagrama de entidade relacionamento) que contemple a situação descrita abaixo:

**ACADEMIA DE GINÁSTICA**

Uma academia de ginástica deseja manter um controle do seu funcionamento. Os alunos são organizados em turmas associadas a um tipo específico de atividade. As informações sobre uma turma são quantidade máxima de alunos, horário da aula, duração da aula, data inicial, data final e tipo de atividade.

Cada turma é orientada por um único instrutor para o qual são cadastrados RG, nome, data de nascimento, titulação e todos os telefones possíveis para sua localização. Um instrutor pode orientar várias turmas que podem ser de diferentes atividades. Para cada turma
existe um aluno monitor que auxilia o instrutor da turma, sendo que um aluno pode ser monitor no máximo em uma turma.

Os dados cadastrados dos alunos são: código de matrícula, data de matrícula, nome, endereço, telefone, data de nascimento, altura e peso.

Um aluno pode estar matriculado em várias turmas se deseja realizar atividades diferentes e para cada matrícula é mantido um registro das
presenças e ausências do aluno.

**Garantias**

- [x] a. todas as ENTIDADES possuam nome
- [x] b. todos os ATRIBUTOS listados estejam representados
- [x] c. que sejam definidos os tipos de dados para cada atributo (utilize INT para números inteiros, VARCHAR para strings, BOOL para booleanos, FLOAT para números decimais, DATE para datas, e TIME para horas)
- [x] d. que seja possível identificar os RELACIONAMENTOS entre as entidades
- [x] e. seja possível identificar as CHAVES em cada entidade
- [x] f. utilize a ferramenta de sua escolha para a construção do DER (Miro, Draw.io, Lucid, ou qualquer outro que desejar)
- [x] g. Entregue como resultado uma imagem (com boa definição) de seu diagrama.
- [x] h. OBJETIVO: Compreender o seu quanto de conhecimento em relação à MODELAGEM DE DADOS RELACIONAIS e sua capacidade de interpretar um CASO DE USO e traduzi-lo em um MODELO DE DADOS aplicável.  

### Inspirações MER

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="mer" title="#mer" src="../.github/draw.io/ER_Model-inspiracao.png" width="400px">
</p>  

### Inspirações DER

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="der" title="#der" src="../.github/draw.io/ER_Diagram-inspiracao.png" width="400px">
</p>

### Compreensão

- O cenário é para controlar o funcionamento de uma academia de ginástica
- e ter os alunos organizados em turmas associadas a um tipo específico de atividade
- informações de uma turma: quantidade máxima de alunos, horário de aula, duração de aula, data inicial, data final, tipo de atividade e instrutor (único)
- informações do instrutor: rg, nome, data de nascimento, titulação, todos os telefones
- um instrutor pode orientar várias turmas que podem ser de diferentes atividades
- para cada turma tem um aluno monitor da turma
- um aluno monitor só pode ser monitor de uma turma
- os dados cadastrados dos alunos: código de matrícula, data de matrícula, nome, endereço, telefone, data de nascimento, altura, peso
- um aluno pode estar matriculado em várias turmas se desejar realizar atividades diferentes
- e para cada matrícula é mantido o registro das presenças e ausenças do aluno

2. Considerando o caso de uso do item 1 do backend: 

**Garantias**

- [x] a. demonstrar as classes
- [x] b. propor os métodos necessários para as classes identificadas
- [x] c. justificar o motivo de sua criação 
- [x] d. OBJETIVO: Compreender o quanto de conhecimento você possui em relação à programação orientada a objetos e sua capacidade de aplicá-la em um caso de uso apresentado.

3. Ainda baseado no caso de uso do item 1 do backend: 

**Garantias**

- [x] a. monte os contratos dos métodos necessários para implementar o cadastro dos alunos e turmas (CRUD), contemplando as particularidades apresentadas no texto.
- [x] b. OBJETIVO: Compreender a sua capacidade prática em transformar um caso de uso em APIs REST.

4. Baseado nos contratos criados no item 3 do backend:  

**Garantias**

- [x] a. implemente as APIs persistindo os dados em um banco de dados relacional
- [x] b. suba o código no GitHub 
- [x] c. OBJETIVO: Compreender a sua capacidade prática em desenvolvimento back-end.

5. As tabelas abaixo estão representadas uma estrutura de dados de um cadastro de pessoa:

![Tabela](../.github/item-5-tabela.jpg)

Com base nas tabelas acima, escreva queries que atendam às necessidades descritas nos tópicos a seguir.

**Garantias**

- [x] a. Para etiquetar uma remessa de correspondência, crie uma query que apresente o nome da
pessoa e seu endereço. Importante: Apenas pessoas com endereço devem ser exibidas na
lista 
- [x] b. Para que possamos alertar a equipe responsável, crie uma query que identifique eventuais
pessoas que não possuam endereço 
- [x] c. Levando em conta que todos os campos do cadastro dos dados pessoa são obrigatórios, crie
uma query que apresente as pessoas que possuem erro em seu cadastro, para que a equipe
possa complementá-lo
- [x] d. Monte uma lista telefônica com “Nome”, “Sexo”, “Telefone” e “Contato”, onde telefone deve
exibir celular ou fixo. Importante: Todas as pessoas devem ser exibidas na lista, mesmo quem
não tenha telefone
- [x] e. Crie uma query que apresente as pessoas com mais de 1 filho 
- [x] f. OBJETIVO: Compreender seu nível de conhecimento sobre a construção de queries SQL a partir
da compreensão de um modelo de dados simples. 

7. Conforme as informações da tabela abaixo:

![Tabela](../.github/item-5-tabela.jpg)

- [x] a. Criar uma API mock [GET]/categorias que entregue em um JSON as informações
- [ ] b. publicar no Heroku ou em outra hospedagem gratuita que julgar mais simples para você *(pendente: Render ou alwaysdata)*
- [x] c. OBJETIVO: Entender se você conhece o conceito de mock e tem habilidade de realizar uma
publicação em ambiente real.

8. Utilizando a API [GET]/categorias do item 7 do backend

- [x] a. apresentar a tela que você criou no item 6 do frontend consumindo os dados e montando dinamicamente as 2 tabelas existentes na tela.
- [x] b. Obs: Caso você não tenha respondido a questão anterior, você pode utilizar o seguinte serviço:
https://ufmsd4brfl.execute-api.us-east-1.amazonaws.com/avaliacao-niky/categorias
- [x] c. OBJETIVO: Analisar a sua capacidade de converter layouts entregues pela equipe de produtos em
telas de sistema.

11. Usando a AWS gratuitamente 

- [ ] a. criar uma fila SQS atachada com uma trigger Lambda que leia a
mensagem entregue e grave no log de execução o conteúdo do JSON 

![json](../.github/item-11-json.jpg)

Para evidenciar seu desenvolvimento print:

- [ ] b. A tela que demonstra a vinculação da fila com o lambda;
- [x] c. O código do serviço lambda; *(`lambda/sqs-logger/index.mjs`)*
- [ ] d. A tela do log de execução com o conteúdo, conforme exemplo abaixo.

![log](../.github/item-11-log.jpg)

- [ ] e. OBJETIVO: Compreender se você possui os conhecimentos básicos para operar uma fila de
processamento assíncrono.

### 📅 Entregas Frontend

- [x] instalar as dependências react, bootstrap
- [x] inserir favicon
- [x] inserir icons
- [x] dimensionar os elementos 
- [x] posicionar os elementos 
- [x] estilizar os elementos os elementos 
- [x] remover linhas da tabela category e ajustar design
- [x] estruturar o crud em objeto
- [x] revisado a lógica do item  10.c
- [x] posicionar icons
- [x] border-radius da tabela resume e ajustar design
- [x] refatorar e componentizar (ConfirmDialog, cliente da API, formatação)
- [x] consumir `GET /categorias` com estados de carregando e erro (item 8)
- [x] Bootstrap 5 via npm, sem jQuery/CDN
- [x] acessibilidade verificada com axe-core dentro do teste Playwright (tema claro; o app não tem tema escuro próprio)

### 📅 Tela Entregues

<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="niky" title="#niky" src="../.github/tela-layout.jpg" width="400px">
</p>  

### 📅 Entregas Backend

- [x] Entender o modelagem de dados do item 1
- [x] Rascunhar o MER do item 1
- [x] Rascunhar o DER do item 1
- [x] Item 2: classes e métodos ([docs](exercicios/item-02-classes.md))
- [x] Item 3: contratos REST ([docs](exercicios/item-03-contratos.md))
- [x] Item 4: API da academia em `api/` com SQLite, 3FN e testes
- [x] Item 5: queries verificadas ([SQL](sql/item-05-consultas.sql))
- [x] Item 7: `GET /categorias` em `api/`
- [x] Item 11: código da Lambda e roteiro

### 📅 Dados Entregues

- MER no drawio
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="MER" title="#MER" src="../.github/draw.io/item-10-MER-niky.jpg" width="400px">
</p>  

- DER no drawio
<p align="center" style="display: flex; align-items: flex-start; justify-content: center;">
  <img alt="DER" title="#DER" src="../.github/draw.io/item-10-DER-niky.jpg" width="400px">
</p>
