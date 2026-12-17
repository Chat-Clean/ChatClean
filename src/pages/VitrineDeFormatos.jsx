import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  CheckCheck,
  Clapperboard,
  CornerUpLeft,
  ExternalLink,
  FileText,
  GalleryHorizontal,
  Image,
  MapPin,
  MousePointerClick,
  Phone,
  Play,
  Type,
} from "lucide-react";

const ICONES = { Type, Image, Clapperboard, FileText, MousePointerClick, GalleryHorizontal, MapPin };

/** Quanto tempo cada formato fica na tela antes de passar ao próximo, sozinho. */
const TEMPO_POR_FORMATO = 6500;

/** A hora que aparece nas mensagens de exemplo, com o duplo check de lida. */
function Hora({ hora = "10:02" }) {
  return (
    <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-zinc-400">
      {hora} <CheckCheck aria-hidden="true" className="h-3.5 w-3.5 text-sky-500" />
    </p>
  );
}

/** Uma variável do template destacada, para mostrar o que muda de contato para contato. */
function Variavel({ children }) {
  return <span className="rounded bg-amber-100 px-1 font-semibold text-amber-900">{children}</span>;
}

/** O balão da empresa, com o cabeçalho (mídia) em cima e os botões embaixo. */
function Balao({ cabecalho, children, botoes, hora }) {
  return (
    <div className="max-w-[94%] overflow-hidden rounded-xl rounded-tl-sm bg-white text-[13px] leading-snug text-zinc-800 shadow-sm">
      {cabecalho}
      <div className="px-3 pb-1.5 pt-2.5">
        {children}
        <Hora hora={hora} />
      </div>
      {botoes ? (
        <div className="divide-y divide-zinc-100 border-t border-zinc-100 text-center text-[13px] font-semibold text-sky-600">
          {botoes.map(({ Icone, rotulo }) => (
            <p key={rotulo} className="flex items-center justify-center gap-1.5 py-2">
              {Icone ? <Icone aria-hidden="true" className="h-3.5 w-3.5" /> : null}
              {rotulo}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** O que o cliente responde em cada exemplo: a campanha virando conversa. */
const RESPOSTAS = {
  texto: "Obrigada, vou ficar de olho!",
  imagem: "Quero ver as peças!",
  video: "Quanto custa o kit completo?",
  documento: "Tem o vestido no tamanho M?",
  botoes: "Quero esse",
  carrossel: "Quero a Bolsa Palha",
  localizacao: "Confirmar presença",
};

/** O balão verde do cliente, que chega pouco depois da mensagem da empresa. */
function Resposta({ texto, parado }) {
  return (
    <motion.div
      initial={parado ? false : { opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 24 }}
      className="ml-auto mt-2 w-fit max-w-[80%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] text-zinc-800 shadow-sm"
    >
      {texto}
      <span className="ml-2 text-[10px] text-zinc-500">10:05</span>
    </motion.div>
  );
}

/** Os cartões do carrossel: deslizam sozinhos para lado, como o cliente faria com o dedo. */
function Carrossel({ parado }) {
  const cartoes = [
    { nome: "Vestido Linho", preco: "R$ 189", cor: "from-[#1f6b3f] to-[#b7923e]" },
    { nome: "Bolsa Palha", preco: "R$ 129", cor: "from-[#b7923e] to-[#6b3f1f]" },
    { nome: "Sandália Areia", preco: "R$ 159", cor: "from-[#14231b] to-[#1f6b3f]" },
    { nome: "Chapéu Praia", preco: "R$ 89", cor: "from-[#6b3f1f] to-[#14231b]" },
  ];
  return (
    <div className="space-y-2">
      <Balao hora="10:02">
        <p>
          Oi, <Variavel>Mariana</Variavel>! Separamos as peças da nova coleção para você. Arraste para o lado:
        </p>
      </Balao>
      <div className="-mr-3 overflow-hidden">
        <motion.div
          className="flex w-max gap-2"
          animate={parado ? undefined : { x: [0, 0, -146, -146, -292, -292, 0] }}
          transition={parado ? undefined : { duration: 6, times: [0, 0.18, 0.32, 0.5, 0.64, 0.86, 1], ease: "easeInOut", repeat: Infinity }}
        >
          {cartoes.map((c) => (
            <div key={c.nome} className="w-[8.5rem] shrink-0 overflow-hidden rounded-xl bg-white shadow-sm">
              <div className={`h-20 bg-gradient-to-br ${c.cor}`} />
              <div className="px-2.5 py-2">
                <p className="text-[12px] font-bold leading-tight text-zinc-800">{c.nome}</p>
                <p className="text-[11px] text-zinc-500">{c.preco}</p>
              </div>
              <p className="border-t border-zinc-100 py-1.5 text-center text-[12px] font-semibold text-sky-600">Ver produto</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** A tela de exemplo de cada formato. */
function Previa({ tipo, parado }) {
  switch (tipo) {
    case "texto":
      return (
        <Balao>
          <p>
            Oi, <Variavel>Mariana</Variavel>! Seu pedido <Variavel>#4821</Variavel> saiu para entrega e chega{" "}
            <Variavel>hoje até as 18h</Variavel>. Qualquer dúvida, é só responder aqui.
          </p>
          <p className="mt-1.5 text-[11px] text-zinc-400">Sua Loja · atendimento</p>
        </Balao>
      );
    case "imagem":
      return (
        <Balao
          cabecalho={
            <div className="flex h-36 items-end bg-[linear-gradient(135deg,#14231b_0%,#1f6b3f_55%,#b7923e_100%)] p-3">
              <span className="rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#14231b]">
                Coleção de verão · 15% off
              </span>
            </div>
          }
        >
          <p>
            Oi, <Variavel>Mariana</Variavel>! A coleção de verão chegou, e você tem 15% de desconto até domingo.
          </p>
        </Balao>
      );
    case "video":
      return (
        <Balao
          cabecalho={
            <div className="relative grid h-36 place-items-center bg-[linear-gradient(160deg,#0b1a12_0%,#1f4a34_60%,#3c9a53_100%)]">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 text-[#14231b] shadow-lg">
                <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <span className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 text-[10px] font-semibold text-white">0:32</span>
            </div>
          }
        >
          <p>Veja em 30 segundos como a nova linha deixa a sua cozinha pronta para o fim de ano.</p>
        </Balao>
      );
    case "documento":
      return (
        <Balao
          cabecalho={
            <div className="m-1.5 flex items-center gap-3 rounded-lg bg-zinc-100 p-3">
              <span className="grid h-10 w-9 place-items-center rounded bg-rose-500 text-[10px] font-black text-white">PDF</span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-zinc-800">Catalogo-verao-2027.pdf</p>
                <p className="text-[11px] text-zinc-500">12 páginas · 2,4 MB</p>
              </div>
            </div>
          }
        >
          <p>
            <Variavel>Mariana</Variavel>, aqui está o catálogo completo da coleção, com preços e tamanhos.
          </p>
        </Balao>
      );
    case "botoes":
      return (
        <Balao
          botoes={[
            { Icone: ExternalLink, rotulo: "Ver no site" },
            { Icone: CornerUpLeft, rotulo: "Quero esse" },
            { Icone: Phone, rotulo: "Ligar para a loja" },
          ]}
        >
          <p>
            <Variavel>Mariana</Variavel>, o tênis que você viu voltou ao estoque, no seu número. Quer garantir o seu?
          </p>
        </Balao>
      );
    case "carrossel":
      return <Carrossel parado={parado} />;
    case "localizacao":
      return (
        <Balao
          cabecalho={
            <div className="relative h-32 overflow-hidden bg-[#e8efe6]">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_47%,#fff_47%,#fff_53%,transparent_53%),linear-gradient(0deg,transparent_45%,#fff_45%,#fff_52%,transparent_52%)]" />
              <div className="absolute left-4 top-3 h-8 w-14 rounded bg-[#cfe3c8]" />
              <div className="absolute bottom-3 right-5 h-10 w-16 rounded bg-[#cfe3c8]" />
              <MapPin aria-hidden="true" className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-full fill-rose-500 text-white" />
            </div>
          }
          botoes={[{ rotulo: "Confirmar presença" }, { rotulo: "Remarcar" }]}
        >
          <p>
            <Variavel>Mariana</Variavel>, sua consulta é <Variavel>amanhã às 14h</Variavel>. Clínica Sorriso, sala 302.
          </p>
        </Balao>
      );
    default:
      return null;
  }
}

/**
 * A vitrine dos formatos de mensagem: a lista à esquerda, com o que cada um
 * faz, o limite da Meta e a categoria; à direita, a tela de um celular com o
 * exemplo do formato escolhido. Passa sozinha de um formato ao outro enquanto
 * está na tela, para quando a pessoa escolhe um (ou aponta o mouse), e com
 * "reduzir movimento" fica parada no que a pessoa escolher.
 *
 * A tela é ilustração (escondida dos leitores de tela): o conteúdo está na
 * lista, que é a parte acessível.
 */
export default function VitrineDeFormatos({ formatos }) {
  const parado = useReducedMotion();
  const refVitrine = useRef(null);
  const naTela = useInView(refVitrine, { amount: 0.4 });
  const [ativo, setAtivo] = useState(0);
  const [escolhido, setEscolhido] = useState(false);
  const [emFoco, setEmFoco] = useState(false);
  const girando = !parado && naTela && !escolhido && !emFoco;

  useEffect(() => {
    if (!girando) return undefined;
    const relogio = setTimeout(() => setAtivo((i) => (i + 1) % formatos.length), TEMPO_POR_FORMATO);
    return () => clearTimeout(relogio);
  }, [girando, ativo, formatos.length]);

  const formato = formatos[ativo];

  return (
    <div
      ref={refVitrine}
      className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16"
      onMouseEnter={() => setEmFoco(true)}
      onMouseLeave={() => setEmFoco(false)}
    >
      <ul className="divide-y divide-creme-borda border-y border-creme-borda">
        {formatos.map((f, indice) => {
          const Icone = ICONES[f.icone];
          const aberto = indice === ativo;
          const idDetalhe = `formato-${f.previa}`;
          return (
            <li key={f.previa}>
              <button
                type="button"
                aria-expanded={aberto}
                aria-controls={idDetalhe}
                onClick={() => {
                  setAtivo(indice);
                  setEscolhido(true);
                }}
                className="group flex w-full items-center gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-creme"
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${
                    aberto ? "bg-brand-chrome text-white" : "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200"
                  }`}
                >
                  <Icone aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className={`text-lg font-bold ${aberto ? "text-zinc-900" : "text-zinc-700"}`}>{f.nome}</span>
                <span
                  className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    f.categorias === "Só marketing" ? "bg-destaque-amarelo text-amber-900" : "bg-destaque-verde text-emerald-900"
                  }`}
                >
                  {f.categorias}
                </span>
              </button>
              <div
                className={`h-0.5 overflow-hidden bg-creme-borda ${aberto && girando ? "" : "invisible"}`}
                aria-hidden="true"
              >
                {aberto && girando ? (
                  <motion.div
                    key={`barra-${ativo}`}
                    className="h-full bg-emerald-600"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: TEMPO_POR_FORMATO / 1000, ease: "linear" }}
                  />
                ) : null}
              </div>
              <AnimatePresence initial={false}>
                {aberto ? (
                  <motion.div
                    id={idDetalhe}
                    key="detalhe"
                    initial={parado ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={parado ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.45, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-[3.75rem] pr-2">
                      <p className="font-semibold text-zinc-900">{f.titulo}</p>
                      <p className="mt-2 leading-relaxed text-zinc-600">{f.texto}</p>
                      <p className="mt-3 text-sm text-zinc-500">
                        <span className="font-semibold text-zinc-700">Na Meta:</span> {f.limite}
                      </p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* O celular de exemplo: acompanha a rolagem no computador */}
      <div aria-hidden="true" className="relative mx-auto w-full max-w-[19rem] lg:sticky lg:top-28">
        <div className="absolute inset-x-4 inset-y-10 -z-10 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="rounded-[2.4rem] border border-zinc-800 bg-zinc-950 p-2.5 shadow-[0_40px_80px_-24px_rgba(20,35,27,0.55)]">
          <div className="flex h-[28rem] flex-col overflow-hidden rounded-[1.9rem] bg-[#efe7dc]">
            <div className="flex items-center gap-2.5 bg-[#0b3d2c] px-4 pb-3 pt-5 text-white">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-xs font-black">SL</span>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-semibold leading-tight">
                  Sua Loja
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-300" />
                </p>
                <p className="text-[11px] text-white/70">Conta comercial</p>
              </div>
            </div>
            <div className="relative flex-1 px-3 py-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={formato.previa}
                  initial={parado ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={parado ? undefined : { opacity: 0, y: -12 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                >
                  <Previa tipo={formato.previa} parado={parado} />
                  <Resposta texto={RESPOSTAS[formato.previa]} parado={parado} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-sm font-semibold text-zinc-600">{formato.nome}: exemplo ilustrativo</p>
      </div>
    </div>
  );
}
