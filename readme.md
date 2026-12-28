> **Projeto de estudo (N1).** O endereço no ar, https://niky.onrender.com, ainda mostra uma versão de 2025. Para ver a atual, rode no computador (seção "Como executar"). A publicação espera decisão ([#21](https://github.com/douglasabnovato/niky/issues/21)).

<h4 align="center"> 
	Niky 🚀
</h4>

<p align="center">
  <img alt="Tela no computador: a tabela de categorias com frequência, valores e beneficiários, os totais por mês e por ano e o resumo por área" src="./docs/imagens/tela-computador-2026-12-26.png" width="620">
  <img alt="A tabela de categorias no celular, que rola para o lado, com o campo de busca em cima" src="./docs/imagens/tela-celular-2026-12-26.png" width="190">
</p>
<p align="center"><sub>Capturas de 26/12/2026, da versão deste README rodando no computador, em 1366 px e 375 px, com os dados de exemplo da API do projeto.</sub></p>

## Estado

Critérios, testes e medições: [docs/MVP.md](docs/MVP.md). O que falta: [issues abertas](https://github.com/douglasabnovato/niky/issues). Ciclos anteriores: [docs/HISTORICO.md](docs/HISTORICO.md).

O enunciado completo do desafio, com o que foi entregue em cada item, também está no [histórico](docs/HISTORICO.md).

## 🧠 O que aprendi

> Proposta de 01/11/2026, escrita a partir do código e das dependências. Ajuste com a sua experiência.

- Separar o front React da API Express e consumir a API por uma camada de serviço (`src/services`).
- Validar entradas com Zod e proteger a API com Helmet e CORS.
- Persistir o CRUD da academia em SQLite com `better-sqlite3`.
- Escrever testes da API com o executor nativo do Node.

### 💻 Sobre o desafio

Esse projeto compreende tanto disciplinas de front-end quanto de back-end.
O teste deve ser realizado com React e Node, mas o objetivo é analisar o seu entendimento dos conceitos e das boas práticas de desenvolvimento.

### ▶️ Como executar

Pré-requisito: Node.js 22.22.2 ou superior (os testes da raiz usam o jsdom 31). São duas partes: a API (`api/`) e o front-end (raiz). Abra um terminal para cada uma, os dois na raiz do projeto. O `npm start` ocupa o terminal: para rodar os outros comandos da mesma parte, pare com Ctrl+C.

```bash
# 1) API: mock de categorias (item 7) e CRUD da academia (itens 3 e 4)
cd api
npm ci
npm start                 # http://localhost:3333  ·  npm test

# 2) Front-end (itens 6, 8, 9 e 10), em outro terminal, na raiz
npm ci
npm start                 # http://localhost:3000  ·  npm test
npm run build             # gera build/

# 3) Fluxo no navegador com axe, na raiz (sobe a API e o front sozinho, nas portas 4317 e 4318)
npx playwright install chromium
npm run test:e2e          # 6 testes no tema claro (o app não tem tema escuro próprio)
```

O front busca `GET {VITE_API_URL}/categorias`; sem a variável, usa `http://localhost:3333`.

As rotas da academia (alunos, instrutores, turmas) não têm login. Para publicar a API, use `API_ACADEMIA=desligada`: ficam só `/categorias` e `/health`. O `render.yaml` já faz isso.

### ☁️ Publicação gratuita

**Demonstração:** https://niky.onrender.com serve um build antigo (conferido em 25/12/2026), e a API ainda não foi publicada; os dados só aparecem rodando localmente (seção "Como executar"). Ver #21.

- Os dois serviços sobem juntos pelo `render.yaml` (Blueprint do Render): a **API** como serviço web gratuito com *root directory* `api`, e o **front** como site estático com `VITE_API_URL` apontando para a API.
- A API dorme após 15 min sem acesso (a primeira chamada leva ~1 min) e o SQLite é recriado a cada reinício.
- **Item 11:** siga [lambda/sqs-logger/README.md](./lambda/sqs-logger/README.md).
- Passo a passo completo: [docs/DEPLOY.md](docs/DEPLOY.md).

### 📊 Estado do MVP & Documentação

| Documento | Conteúdo |
|---|---|
| [docs/ANALISE.md](./docs/ANALISE.md) | Situação de cada item, diagnóstico, rubrica e notas antes/depois |
| [docs/ARQUITETURA.md](./docs/ARQUITETURA.md) | C4, modelo 3FN da academia e ADRs |
| [docs/PLANO-DE-ACAO.md](./docs/PLANO-DE-ACAO.md) | Tarefas priorizadas por MoSCoW |
| [docs/exercicios/item-02-classes.md](./docs/exercicios/item-02-classes.md) | Item 2 — classes, métodos e justificativas |
| [docs/exercicios/item-03-contratos.md](./docs/exercicios/item-03-contratos.md) | Item 3 — contratos REST |
| [docs/exercicios/item-09-analise-critica.md](./docs/exercicios/item-09-analise-critica.md) | Item 9 — o que foi aplicado da análise |
| [docs/sql/item-05-consultas.sql](./docs/sql/item-05-consultas.sql) | Item 5 — queries (com [schema e dados](./docs/sql/item-05-schema.sql)) |

| Momento | Nota MVP | Situação |
|---|---|---|
| Antes (27/09/2026) | 3,62 | Reprovado — 7 de 11 itens sem entrega |
| Depois (27/09/2026) | 8,48 | Aprovado — faltam só a publicação e os prints da AWS |

### 💡 Referências

- [reactjs](https://reactjs.org/)
- [bootstrap](https://icons.getbootstrap.com/)
- [react-bootstrap](https://react-bootstrap.github.io/docs/components/table)
- [material design](https://getmdl.io/customize/index.html)
- [CRUD Operations](https://www.youtube.com/watch?v=QVokz2OrEy8)
- [modelos-de-dados](https://www.infonova.com.br/gestao-de-ti/o-que-sao-modelos-de-dados/)
- [modelagem-bd](https://www.devmedia.com.br/mer-e-der-modelagem-de-bancos-de-dados/14332)
- [mer-e-der](https://www.alura.com.br/artigos/mer-e-der-funcoes)

### 🚀 Conclusão

Esse projeto avalia a habilidade de realizar tarefas de frontend e backend juntamente com soft skills, como, a compreensão e interpretação das tarefas em texto, buscar respostas e perguntar a outros membros da equipe conforme os processos de desenvolvimento em equipe.

Feito com ❤️ por Douglas A B Novato. 👋🏽 [Entre em contato!](https://www.linkedin.com/in/douglasabnovato/)
 
Fonte do projeto na [niky](https://www.niky.com.vc/) 👋
