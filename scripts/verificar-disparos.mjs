/** Execute após npm run build. Verifica o que chega sem executar o React. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { indiceParaLlms } from "../api/llms.js";
import { mapaDoSite } from "../api/_nucleo/paginasDoSite.js";
import { PAGINAS_FIXAS, arquivoDaPaginaFixa } from "../src/domain/paginasFixas.js";
import { REVISADO_EM, CUSTO_UNITARIO } from "../src/domain/disparos.js";
import {
  METADADOS_DA_PAGINA as pagina, DOMINIO, ID_DO_DADO_ESTRUTURADO, PERGUNTAS, dadoEstruturado,
} from "../src/pages/disparoEmMassaPublico.js";

const ler = (arquivo) => readFileSync(new URL("../dist/" + arquivo, import.meta.url), "utf8");
const limpar = (s) => s.replace(/\s+/g, " ").trim();
const url = DOMINIO + pagina.caminho;
const doc = new JSDOM(ler(arquivoDaPaginaFixa(pagina).slice(1)), { url }).window.document;
const unico = (seletor) => {
  const itens = doc.querySelectorAll(seletor);
  assert.equal(itens.length, 1, seletor);
  return itens[0];
};

assert.equal(doc.title, pagina.titulo);
assert.equal(unico('link[rel="canonical"]').href, url);
assert.equal(unico('meta[property="og:url"]').content, url);
assert.equal(unico('meta[name="description"]').content, pagina.descricao);
assert.equal(unico('meta[property="og:description"]').content, pagina.descricao);
assert.equal(unico('meta[name="twitter:title"]').content, pagina.titulo);
assert.doesNotMatch(unico('meta[name="robots"]').content, /noindex|nofollow/);
assert.equal(unico("h1").textContent, "Disparo em massa no WhatsApp pela API Oficial");
assert.ok(unico("#quanto-custa").textContent.includes(CUSTO_UNITARIO));
assert.equal(doc.querySelectorAll('main [style*="opacity:0"]').length, 0);
assert.deepEqual([...unico("#quanto-custa table").tBodies[0].rows].map(
  (row) => [...row.cells].map((cell) => limpar(cell.textContent)),
), [
  ["100", "R$ 33", "R$ 4"], ["500", "R$ 165", "R$ 20"], ["1.000", "R$ 330", "R$ 40"],
  ["5.000", "R$ 1.650", "R$ 200"], ["10.000", "R$ 3.300", "R$ 400"],
]);
for (const img of doc.images) {
  assert.ok(existsSync(new URL("../dist" + img.getAttribute("src"), import.meta.url)), img.src);
}
for (const link of doc.querySelectorAll('main a[href^="#"]')) {
  assert.ok(doc.getElementById(link.hash.slice(1)), link.hash);
}
const dados = JSON.parse(unico("#" + ID_DO_DADO_ESTRUTURADO).textContent);
assert.deepEqual(dados, dadoEstruturado());
const respostas = [...doc.querySelectorAll("#duvidas details")].map((item) => ({
  q: item.querySelector("summary").textContent.trim(), a: item.querySelector("p").textContent,
}));
assert.deepEqual(respostas, PERGUNTAS);
const faq = dados["@graph"].find((item) => item["@type"] === "FAQPage");
assert.deepEqual(faq.mainEntity.map((item) => ({ q: item.name, a: item.acceptedAnswer.text })), respostas);
const mapa = new JSDOM(mapaDoSite(DOMINIO), { contentType: "application/xml" }).window.document;
const urls = [...mapa.querySelectorAll("loc")].map((loc) => loc.textContent);
const indice = indiceParaLlms(DOMINIO);
for (const { caminho } of PAGINAS_FIXAS) {
  assert.equal(urls.filter((u) => u === DOMINIO + caminho).length, 1, caminho);
  assert.equal(indice.split("\n").filter((l) => l.startsWith("- " + DOMINIO + caminho + ":")).length, 1, caminho);
}
assert.equal(mapa.querySelectorAll("url")[urls.indexOf(url)].querySelector("lastmod").textContent, REVISADO_EM);
assert.match(indice.split("\n").find((l) => l.includes(url)), /R\$ 330.*R\$ 40/);
const robots = ler("robots.txt");
assert.ok(robots.includes("Sitemap: " + DOMINIO + "/sitemap.xml"));
for (const agente of ["*", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"]) {
  assert.ok(robots.replaceAll("\r", "").includes("User-agent: " + agente + "\nAllow: /\n"), agente);
}
console.log(`SEO conferido. ${respostas.length} respostas, 5 volumes e ${urls.length} páginas permanentes no sitemap e no llms.txt.`);
