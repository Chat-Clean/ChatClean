// Referências comerciais da ChatClean para o Brasil. Ao rever os valores,
// atualizar também a data editorial usada pelo artigo e pelo sitemap.
export const PUBLICADO_EM = "2026-12-15";
export const REVISADO_EM = "2026-12-17";
export const PRECO_POR_MENSAGEM = Object.freeze({ marketing: 0.33, utilidade: 0.04 });

export function custoTemplate(categoria, entregas = 1) {
  const valor = PRECO_POR_MENSAGEM[categoria] * entregas;
  return valor.toLocaleString("pt-BR", {
    style: "currency", currency: "BRL", minimumFractionDigits: Number.isInteger(valor) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export const CUSTO_UNITARIO = `No Brasil, a ChatClean estima ${custoTemplate("marketing")} por template de marketing e ${custoTemplate("utilidade")} por template de utilidade. A conta considera as mensagens entregues que geram cobrança.`;
export const CUSTO_MIL = `Para 1.000 mensagens entregues e cobradas, estime ${custoTemplate("marketing", 1000)} em templates de marketing ou ${custoTemplate("utilidade", 1000)} em templates de utilidade.`;
