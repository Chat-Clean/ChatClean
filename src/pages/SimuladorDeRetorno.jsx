import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const reais = (valor, casas = 0) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: casas, maximumFractionDigits: casas });
const inteiro = (valor) => Math.round(valor).toLocaleString("pt-BR");

/** Um número que corre do valor anterior para o novo quando a simulação muda. */
function NumeroAnimado({ valor, formatar }) {
  const parado = useReducedMotion();
  const [mostrado, setMostrado] = useState(valor);
  const anterior = useRef(valor);
  useEffect(() => {
    if (parado) {
      setMostrado(valor);
      anterior.current = valor;
      return undefined;
    }
    const controle = animate(anterior.current, valor, {
      duration: 0.6,
      ease: [0.45, 0, 0.2, 1],
      onUpdate: setMostrado,
    });
    anterior.current = valor;
    return () => controle.stop();
  }, [valor, parado]);
  return <span className="tabular-nums">{formatar(mostrado)}</span>;
}

/** Um controle deslizante com o rótulo e o valor escolhido ao lado. */
function Deslizante({ rotulo, valor, min, max, passo, aoMudar, mostrar }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-zinc-800">
          {rotulo}
        </label>
        <span className="text-lg font-bold tabular-nums text-zinc-900">{mostrar(valor)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(e) => aoMudar(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer accent-emerald-600"
      />
    </div>
  );
}

/**
 * O simulador de retorno de uma campanha: quantos contatos, a categoria do
 * template, quantos compram e o ticket médio. Devolve quanto a campanha custa
 * em tarifa da Meta, quanto pode faturar e quantas vezes isso paga o
 * investimento, com os números correndo a cada mudança e duas barras que
 * mostram o tamanho de um contra o outro.
 *
 * É uma conta com os números que a pessoa escolhe, e a tela diz isso.
 */
export default function SimuladorDeRetorno({ precos, inicial }) {
  const parado = useReducedMotion();
  const [contatos, setContatos] = useState(inicial.contatos);
  const [categoria, setCategoria] = useState(inicial.categoria);
  const [conversao, setConversao] = useState(inicial.conversao);
  const [ticket, setTicket] = useState(inicial.ticket);

  const preco = precos[categoria];
  const investimento = contatos * preco;
  const vendas = (contatos * conversao) / 100;
  const faturamento = vendas * ticket;
  const retorno = investimento > 0 ? faturamento / investimento : 0;
  const maior = Math.max(investimento, faturamento, 1);
  const larguraInvestimento = `${Math.max((investimento / maior) * 100, 1.5)}%`;
  const larguraFaturamento = `${Math.max((faturamento / maior) * 100, 1.5)}%`;
  const transicaoDaBarra = parado ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 22 };

  return (
    <div className="grid overflow-hidden rounded-3xl border border-creme-borda bg-white shadow-sm lg:grid-cols-2">
      {/* Os números da campanha */}
      <div className="space-y-7 p-7 md:p-10">
        <fieldset>
          <legend className="font-semibold text-zinc-800">Categoria do template</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-creme p-1.5">
            {[
              { chave: "marketing", rotulo: "Marketing" },
              { chave: "utilidade", rotulo: "Utilidade" },
            ].map((opcao) => {
              const marcado = categoria === opcao.chave;
              return (
                <label
                  key={opcao.chave}
                  className={`relative cursor-pointer rounded-xl px-3 py-2.5 text-center text-sm font-bold transition-colors focus-within:ring-2 focus-within:ring-emerald-600 ${
                    marcado ? "text-white" : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  {marcado ? (
                    <motion.span
                      layoutId={parado ? undefined : "categoria-marcada"}
                      className="absolute inset-0 rounded-xl bg-brand-chrome"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  ) : null}
                  <input
                    type="radio"
                    name="categoria-simulador"
                    value={opcao.chave}
                    checked={marcado}
                    onChange={() => setCategoria(opcao.chave)}
                    className="sr-only"
                  />
                  <span className="relative">
                    {opcao.rotulo} · {reais(precos[opcao.chave], 2)}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <Deslizante
          rotulo="Entregas cobradas"
          valor={contatos}
          min={500}
          max={20000}
          passo={500}
          aoMudar={setContatos}
          mostrar={inteiro}
        />
        <Deslizante
          rotulo="Quantos compram"
          valor={conversao}
          min={0.5}
          max={10}
          passo={0.5}
          aoMudar={setConversao}
          mostrar={(v) => `${v.toLocaleString("pt-BR")}%`}
        />
        <Deslizante
          rotulo="Ticket médio"
          valor={ticket}
          min={20}
          max={2000}
          passo={10}
          aoMudar={setTicket}
          mostrar={(v) => reais(v)}
        />
      </div>

      {/* O resultado */}
      <div className="flex flex-col justify-between gap-8 bg-[#0f1d16] p-7 text-white md:p-10" aria-live="polite">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Faturamento estimado</p>
          <p className="mt-2 flex items-center gap-3 text-5xl font-black tracking-tight md:text-6xl">
            <TrendingUp aria-hidden="true" className="h-10 w-10 text-emerald-400" />
            <span>
              <NumeroAnimado valor={retorno} formatar={(v) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 0 })}x`} />
            </span>
          </p>
          <p className="mt-2 text-white/70">o valor dos templates</p>
        </div>

        <div className="space-y-5">
          <div>
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-white/70">Custo dos templates</span>
              <span className="text-lg font-bold">
                <NumeroAnimado valor={investimento} formatar={(v) => reais(v)} />
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-amber-400" animate={{ width: larguraInvestimento }} transition={transicaoDaBarra} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-white/70">
                Faturamento com <NumeroAnimado valor={vendas} formatar={inteiro} /> vendas
              </span>
              <span className="text-lg font-bold">
                <NumeroAnimado valor={faturamento} formatar={(v) => reais(v)} />
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-emerald-400" animate={{ width: larguraFaturamento }} transition={transicaoDaBarra} />
            </div>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-white/50">
          O cálculo considera apenas os templates cobrados. O plano, as tarifas de envio e os custos de cada
          venda ficam fora da simulação. {categoria === "utilidade" && "Templates de utilidade são para avisos sem promoção."}
        </p>
      </div>
    </div>
  );
}
