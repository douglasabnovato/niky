/*
 * App.test.js · itens 8 e 10: tabelas montadas pela API, estados de erro e regra de exclusão.
 */
import React from "react";
import { render, screen, fireEvent, within, waitFor } from "@testing-library/react";
import App, { DELETE_QUESTION, MONTHLY_ERROR } from "./index";
import { totalizar, totalizarPorPeriodo } from "../../utils/format";
import { fetchCategorias } from "../../services/categorias";

const CATEGORIAS = [
  { id: 1, categoria: "Alimentação", recorrencia: "Diária", valor: 45.5, valorTotal: 63700, beneficiarios: 70 },
  { id: 2, categoria: "Combustível", recorrencia: "Mensal", valor: 100, valorTotal: 3500, beneficiarios: 35 },
];

/* Simula a resposta do fetch. */
function mockFetch(response) {
  global.fetch = vi.fn(() => response);
}

describe("App", () => {
  /* Fluxo principal (#20): filtra o grupo, troca a frequência e salva; roda também com a lista invertida. */
  test.each([
    ["na ordem da API", CATEGORIAS],
    ["com a lista invertida", [...CATEGORIAS].reverse()],
  ])("filtra por grupo, troca a frequência e salva (%s)", async (_, lista) => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(lista) }));
    render(<App />);
    const categorias = await screen.findByRole("region", { name: "Categorias" });
    fireEvent.change(within(categorias).getByRole("combobox", { name: "Filtrar por grupo" }), { target: { value: "Combustível" } });
    const linhas = within(categorias).getAllByRole("row").filter((r) => r.closest("tbody"));
    expect(linhas).toHaveLength(1);
    expect(linhas[0]).toHaveTextContent("Combustível");

    const resumo = screen.getByRole("region", { name: "Resumo" });
    const salvar = within(resumo).getByRole("button", { name: "Salvar alterações" });
    expect(salvar).toBeDisabled();
    fireEvent.change(within(resumo).getByRole("combobox", { name: "Frequência de Combustível" }), { target: { value: "Semanal" } });
    expect(salvar).toBeEnabled();
    fireEvent.click(salvar);

    expect(within(resumo).getByRole("status")).toHaveTextContent("Alterações salvas só nesta página.");
    expect(document.activeElement).toHaveAttribute("id", "mensagem-resumo");
    expect(within(resumo).getByRole("combobox", { name: "Frequência de Combustível" })).toHaveValue("Semanal");
    expect(within(resumo).getByRole("combobox", { name: "Frequência de Alimentação" })).toHaveValue("Diária");
    expect(salvar).toBeDisabled();
    expect(within(resumo).getByRole("button", { name: "Descartar alterações" })).toBeDisabled();
  });

  test("avisa ao sair da página só enquanto há alterações não salvas", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    const sair = () => {
      const evento = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(evento);
      return evento.defaultPrevented;
    };
    const combo = await screen.findByRole("combobox", { name: "Frequência de Alimentação" });
    expect(sair()).toBe(false);
    fireEvent.change(combo, { target: { value: "Semanal" } });
    expect(sair()).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Salvar alterações" }));
    expect(sair()).toBe(false);
  });

  test("as tabelas roláveis recebem foco pelo teclado (axe scrollable-region-focusable)", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    for (const nome of ["Tabela de categorias", "Tabela do resumo"]) {
      expect(await screen.findByRole("group", { name: nome })).toHaveAttribute("tabindex", "0");
    }
  });

  test("monta as duas tabelas a partir de GET /categorias", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    const categorias = await screen.findByRole("region", { name: "Categorias" });
    expect(within(categorias).getByText("R$ 63.700,00")).toBeInTheDocument();
    const resumo = screen.getByRole("region", { name: "Resumo" });
    expect(within(resumo).getByRole("combobox", { name: "Frequência de Alimentação" })).toHaveValue("Diária");
    expect(global.fetch.mock.calls[0][0]).toMatch(/\/categorias$/);
  });

  test("mostra erro com Tentar novamente quando a API falha", async () => {
    mockFetch(Promise.reject(new TypeError("Failed to fetch")));
    render(<App />);
    expect(await screen.findByText("Não foi possível conectar à API de categorias.")).toBeInTheDocument();
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByRole("region", { name: "Categorias" })).toBeInTheDocument();
  });

  test("pede confirmação e remove a linha quando a frequência não é Mensal", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: "Excluir Alimentação" }));
    expect(screen.getByRole("dialog")).toHaveTextContent(DELETE_QUESTION);
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Excluir" }));
    expect(screen.queryByRole("button", { name: "Excluir Alimentação" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salvar alterações" })).toBeEnabled();
  });

  test("depois de excluir, o foco vai para a mensagem, porque o botão de origem sumiu", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: "Excluir Alimentação" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Excluir" }));
    await waitFor(() => expect(document.activeElement).toHaveAttribute("id", "mensagem-resumo"));
    expect(document.activeElement).toHaveTextContent("Categoria Alimentação excluída.");
  });

  test("bloqueia a exclusão quando a frequência escolhida no combo é Mensal", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    const combo = await screen.findByRole("combobox", { name: "Frequência de Alimentação" });
    fireEvent.change(combo, { target: { value: "Mensal" } });
    fireEvent.click(screen.getByRole("button", { name: "Excluir Alimentação" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Excluir" }));
    expect(screen.getByRole("alert")).toHaveTextContent(MONTHLY_ERROR);
    expect(screen.getByRole("button", { name: "Excluir Alimentação" })).toBeInTheDocument();
  });

  test("cancelar a confirmação não altera nada", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: "Excluir Combustível" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.getByRole("button", { name: "Excluir Combustível" })).toBeInTheDocument();
  });

  test("a busca filtra a tabela de categorias sem diferenciar acentos", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    const categorias = await screen.findByRole("region", { name: "Categorias" });
    fireEvent.change(screen.getByRole("searchbox", { name: "Pesquisar categoria" }), { target: { value: "combustivel" } });
    const rows = within(categorias).getAllByRole("row").slice(1, -1);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent("Combustível");
  });

  test("mostra o total das categorias visíveis e recalcula com a busca", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve(CATEGORIAS) }));
    render(<App />);
    const categorias = await screen.findByRole("region", { name: "Categorias" });
    const total = () => within(categorias).getByRole("rowheader", { name: /Total/ }).closest("tr");
    expect(total()).toHaveTextContent("Total por mês (2 categorias)");
    expect(total()).toHaveTextContent("R$ 67.200,00");
    expect(total()).toHaveTextContent("105");
    fireEvent.change(screen.getByRole("searchbox", { name: "Pesquisar categoria" }), { target: { value: "alimenta" } });
    expect(total()).toHaveTextContent("Total por mês (1 categoria)");
    expect(total()).toHaveTextContent("R$ 63.700,00");
  });

  test("busca sem resultado mostra a mensagem de vazio e esconde o total", async () => {
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve([...CATEGORIAS].reverse()) }));
    render(<App />);
    const categorias = await screen.findByRole("region", { name: "Categorias" });
    fireEvent.change(screen.getByRole("searchbox", { name: "Pesquisar categoria" }), { target: { value: "inexistente" } });
    expect(within(categorias).getByRole("status")).toHaveTextContent("Nenhuma categoria encontrada.");
    expect(within(categorias).queryByRole("rowheader", { name: /Total/ })).not.toBeInTheDocument();
  });

  test("mostra o carregamento enquanto a API não responde", () => {
    mockFetch(new Promise(() => {}));
    render(<App />);
    expect(screen.getByText(/Carregando categorias/)).toBeInTheDocument();
  });
});

describe("totalizar e cliente da API", () => {
  test("soma valores e ignora campos inválidos", () => {
    expect(totalizar(CATEGORIAS)).toEqual({ valorTotal: 67200, beneficiarios: 105 });
    expect(totalizar([{ valorTotal: "x", beneficiarios: null }])).toEqual({ valorTotal: 0, beneficiarios: 0 });
    expect(totalizar([])).toEqual({ valorTotal: 0, beneficiarios: 0 });
  });

  test("separa o total do mês do total do ano", () => {
    const anual = { recorrencia: "Anual", valorTotal: 42000, beneficiarios: 35 };
    expect(totalizarPorPeriodo([anual, ...CATEGORIAS])).toEqual([
      { periodo: "mês", quantidade: 2, valorTotal: 67200, beneficiarios: 105 },
      { periodo: "ano", quantidade: 1, valorTotal: 42000, beneficiarios: 35 },
    ]);
    expect(totalizarPorPeriodo([])).toEqual([]);
  });

  test("erro HTTP e resposta que não é lista viram mensagem clara", async () => {
    mockFetch(Promise.resolve({ ok: false, status: 500 }));
    await expect(fetchCategorias()).rejects.toThrow("A API respondeu com erro 500.");
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.resolve({}) }));
    await expect(fetchCategorias()).rejects.toThrow("Resposta inesperada da API.");
    mockFetch(Promise.resolve({ ok: true, json: () => Promise.reject(new SyntaxError("Unexpected token '<'")) }));
    await expect(fetchCategorias()).rejects.toThrow("Resposta inesperada da API.");
  });
});
/* fim de App.test.js */
