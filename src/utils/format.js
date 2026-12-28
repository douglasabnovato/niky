/*
 * format.js · formatação monetária no padrão brasileiro.
 */
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/* Converte número em "R$ 1.234,56". */
export function formatBRL(value) {
  return currency.format(Number(value) || 0);
}
/* Soma o valor total e os beneficiários das categorias; valores inválidos contam como zero. */
export function totalizar(categorias) {
  return categorias.reduce(
    (t, c) => ({ valorTotal: t.valorTotal + (Number(c.valorTotal) || 0), beneficiarios: t.beneficiarios + (Number(c.beneficiarios) || 0) }),
    { valorTotal: 0, beneficiarios: 0 },
  );
}

/*
 * Totais separados por período: o valor total das categorias anuais é do ano; o das outras já é do mês
 * (valor × beneficiários × ocorrências no mês, RN04). Somar os dois não dá nem o mês nem o ano.
 */
export function totalizarPorPeriodo(categorias) {
  const anual = (c) => c.recorrencia === "Anual";
  return [["mês", categorias.filter((c) => !anual(c))], ["ano", categorias.filter(anual)]]
    .filter(([, lista]) => lista.length > 0)
    .map(([periodo, lista]) => ({ periodo, quantidade: lista.length, ...totalizar(lista) }));
}
/* fim de format.js */
