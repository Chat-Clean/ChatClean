import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Ban,
  BarChart3,
  BadgeCheck,
  CalendarClock,
  Check,
  CheckCheck,
  Eye,
  Image,
  Megaphone,
  MessagesSquare,
  ShieldCheck,
  UserRound,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/animated/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/animated/StaggerGroup";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LINK_DO_WHATSAPP } from "@/domain/whatsapp";
import {
  BOAS_PRATICAS,
  COMPARATIVO,
  CUSTOS,
  FORMAS_DE_DISPARAR,
  METADADOS_DA_PAGINA,
  PASSOS,
  PERGUNTAS,
  PUBLICADO_EM,
  RESUMO,
  REVISADO_EM,
  SEGMENTOS,
  USOS,
  VANTAGENS,
} from "./disparoEmMassaPublico";

const DOMINIO = "https://chatclean.com.br";
const ID_DO_DADO_ESTRUTURADO = "ld-disparo-em-massa";

/** Os ícones dos dados, pelo nome que o arquivo de conteúdo usa. */
const ICONES = {
  Ban,
  BarChart3,
  CalendarClock,
  Eye,
  Image,
  Megaphone,
  MessagesSquare,
  ShieldCheck,
  UserRound,
  Workflow,
  Zap,
};

/** Os números da campanha de exemplo do topo. Ilustrativos, e a tela diz isso. */
const METRICAS_DE_EXEMPLO = [
  { rotulo: "Enviadas", valor: 1000, cor: "bg-sky-500" },
  { rotulo: "Entregues", valor: 982, cor: "bg-emerald-500" },
  { rotulo: "Lidas", valor: 847, cor: "bg-amber-500" },
  { rotulo: "Respostas", valor: 231, cor: "bg-rose-500" },
];

/** O dado estruturado da página: artigo, perguntas, trilha e serviço. */
function dadoEstruturado() {
  const endereco = `${DOMINIO}${METADADOS_DA_PAGINA.caminho}`;
  const organizacao = {
    "@type": "Organization",
    name: "ChatClean",
    url: DOMINIO,
    /* O Logotipo Rasterizado, como no artigo da API Oficial. O endereço vai
       escrito por inteiro: a verificação de imagens lê o literal. */
    logo: {
      "@type": "ImageObject",
      url: "https://chatclean.com.br/logotipo-chatclean.png",
      width: 600,
      height: 120,
    },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Disparo em massa no WhatsApp pela API Oficial: guia completo",
        description: METADADOS_DA_PAGINA.descricao,
        inLanguage: "pt-BR",
        author: { "@type": "Organization", name: "ChatClean", url: DOMINIO },
        publisher: organizacao,
        mainEntityOfPage: endereco,
        datePublished: PUBLICADO_EM,
        dateModified: REVISADO_EM,
        about: ["Disparo em massa no WhatsApp", "API Oficial do WhatsApp Business", "Campanhas de WhatsApp"],
      },
      {
        "@type": "Service",
        name: "Disparo em massa no WhatsApp",
        serviceType: "Campanhas de WhatsApp pela API Oficial",
        description:
          "Campanhas de WhatsApp pela API Oficial da Meta, com templates aprovados, agendamento, personalização, métricas de entrega e leitura, e respostas organizadas no CRM da ChatClean.",
        provider: organizacao,
        areaServed: { "@type": "Country", name: "Brasil" },
        url: endereco,
      },
      {
        "@type": "FAQPage",
        mainEntity: PERGUNTAS.map((p) => ({
          "@type": "Question",
          name: p.q,
          acceptedAnswer: { "@type": "Answer", text: p.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${DOMINIO}/` },
          { "@type": "ListItem", position: 2, name: "Disparo em massa no WhatsApp", item: endereco },
        ],
      },
    ],
  };
}

/** Título de seção no padrão das páginas internas, com o destaque em verde. */
function TituloDeSecao({ id, children, centro = false, className = "" }) {
  return (
    <h2
      id={id}
      className={`text-4xl font-black leading-[1.05] tracking-tighter text-balance text-zinc-900 md:text-5xl ${
        centro ? "text-center" : ""
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/** O celular com a campanha chegando, e o painel com o resultado dela. */
function CampanhaDeExemplo() {
  const maximo = METRICAS_DE_EXEMPLO[0].valor;
  return (
    <figure className="relative mx-auto w-full max-w-md lg:mx-0">
      <figcaption className="sr-only">
        Exemplo ilustrativo de uma campanha de WhatsApp: a mensagem que o cliente recebe e o painel de resultado.
      </figcaption>

      {/* O celular */}
      <div className="relative ml-auto w-[16.5rem] rounded-[2.4rem] border border-white/15 bg-zinc-950 p-2.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] sm:w-[18rem]">
        <div className="overflow-hidden rounded-[1.9rem] bg-[#efe7dc]">
          <div className="flex items-center gap-2.5 bg-[#0b3d2c] px-4 pb-3 pt-5 text-white">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-xs font-black">SL</span>
            <div className="min-w-0">
              <p className="flex items-center gap-1 text-sm font-semibold leading-tight">
                Sua Loja
                <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" />
              </p>
              <p className="text-[11px] text-white/70">Conta comercial</p>
            </div>
          </div>
          <div className="space-y-2 px-3 py-4">
            <div className="max-w-[92%] overflow-hidden rounded-xl rounded-tl-sm bg-white text-[13px] leading-snug text-zinc-800 shadow-sm">
              <div className="flex h-24 items-end bg-[linear-gradient(135deg,#14231b_0%,#1f6b3f_55%,#b7923e_100%)] p-3">
                <span className="rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#14231b]">
                  Coleção de verão
                </span>
              </div>
              <div className="px-3 pb-1.5 pt-2.5">
                <p>
                  Oi, <strong>Mariana</strong>! A coleção de verão chegou e você tem 15% de desconto até domingo. Quer ver as
                  peças?
                </p>
                <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-zinc-400">
                  10:02 <CheckCheck aria-hidden="true" className="h-3.5 w-3.5 text-sky-500" />
                </p>
              </div>
              <div className="divide-y divide-zinc-100 border-t border-zinc-100 text-center text-[13px] font-semibold text-sky-600">
                <p className="py-2">Ver a coleção</p>
                <p className="py-2">Quero falar com alguém</p>
              </div>
            </div>
            <div className="ml-auto w-fit max-w-[80%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] text-zinc-800 shadow-sm">
              Quero falar com alguém
              <span className="ml-2 text-[10px] text-zinc-500">10:05</span>
            </div>
          </div>
        </div>
      </div>

      {/* O painel da campanha, por cima do canto do celular */}
      <div className="absolute -bottom-10 left-0 w-[15.5rem] rounded-2xl border border-white/20 bg-white/95 p-4 text-zinc-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-left-6 sm:w-[17rem]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Campanha de exemplo</p>
        <p className="mt-0.5 text-sm font-bold">Coleção de verão</p>
        <ul className="mt-3 space-y-2.5">
          {METRICAS_DE_EXEMPLO.map((m) => (
            <li key={m.rotulo}>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-zinc-600">{m.rotulo}</span>
                <span className="font-bold tabular-nums">{m.valor.toLocaleString("pt-BR")}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-100">
                <div className={`h-full rounded-full ${m.cor}`} style={{ width: `${(m.valor / maximo) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[10px] text-zinc-400">Números ilustrativos.</p>
      </div>
    </figure>
  );
}

/**
 * `/disparo-em-massa-whatsapp`: a página pilar de disparo em massa. Segue a
 * página da API Oficial (o que é, vantagens, como funciona, quanto custa e
 * dúvidas) com o visual das páginas internas novas: hero escura, títulos em
 * peso máximo, listas com divisórias e a entrada animada da home.
 *
 * Título, descrição e canônica são aplicados ao montar e devolvidos ao sair,
 * como na página de Integrações; o HTML servido já chega com eles, pela cópia
 * do shell que o build grava (`scripts/gerar-paginas-fixas.mjs`). O dado
 * estruturado (artigo, serviço, perguntas e trilha) entra no `<head>` ao
 * montar e sai ao desmontar.
 */
export default function DisparoEmMassa() {
  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = METADADOS_DA_PAGINA.titulo;

    const garantir = (seletor, criar) => {
      let elemento = document.head.querySelector(seletor);
      const criado = !elemento;
      if (criado) {
        elemento = criar();
        document.head.appendChild(elemento);
      }
      return { elemento, criado };
    };
    const descricao = garantir('meta[name="description"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    });
    const descricaoAnterior = descricao.elemento.getAttribute("content");
    descricao.elemento.setAttribute("content", METADADOS_DA_PAGINA.descricao);

    const canonica = garantir('link[rel="canonical"]', () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    });
    const canonicaAnterior = canonica.elemento.getAttribute("href");
    canonica.elemento.setAttribute("href", `${DOMINIO}${METADADOS_DA_PAGINA.caminho}`);

    document.getElementById(ID_DO_DADO_ESTRUTURADO)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = ID_DO_DADO_ESTRUTURADO;
    ld.text = JSON.stringify(dadoEstruturado());
    document.head.appendChild(ld);

    return () => {
      document.title = tituloAnterior;
      if (descricao.criado) descricao.elemento.remove();
      else if (descricaoAnterior !== null) descricao.elemento.setAttribute("content", descricaoAnterior);
      if (canonica.criado) canonica.elemento.remove();
      else if (canonicaAnterior !== null) canonica.elemento.setAttribute("href", canonicaAnterior);
      ld.remove();
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-creme text-zinc-900">
      <Navbar />

      {/* Topo: a promessa e a campanha chegando no celular */}
      <section
        aria-labelledby="disparo-titulo"
        className="relative overflow-hidden aurora-bg aurora-beams px-4 pb-28 pt-28 md:pt-36 lg:pb-32"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-white opacity-30" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <Reveal>
            <nav aria-label="Trilha de navegação" className="mb-6 text-sm text-white/70">
              <ol className="flex items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  Disparo em massa
                </li>
              </ol>
            </nav>
            <span className="mb-5 inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md">
              Disparo em massa · API Oficial
            </span>
            <h1
              id="disparo-titulo"
              className="text-4xl font-black leading-[1.05] tracking-tighter text-balance text-white md:text-5xl xl:text-6xl"
            >
              Disparo em massa no WhatsApp <span className="brilho-latao">sem risco de banimento</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Envie campanhas para milhares de clientes pela <strong className="text-white">API Oficial do WhatsApp</strong>,
              com templates aprovados pela Meta, agendamento, personalização e métricas de entrega e leitura. As
              respostas chegam organizadas no CRM da ChatClean.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={LINK_DO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-emerald-700 shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
              >
                Falar com um especialista
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Como funciona
              </a>
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <CampanhaDeExemplo />
          </Reveal>
        </div>
      </section>

      {/* O que é: a resposta direta, para quem busca e para quem resume */}
      <section aria-labelledby="o-que-e-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <Reveal>
            <TituloDeSecao id="o-que-e-titulo">
              O que é disparo em massa <span className="text-brand-chrome">no WhatsApp?</span>
            </TituloDeSecao>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-zinc-700">
              <p>
                <strong>Disparo em massa no WhatsApp</strong> é o envio de uma mesma mensagem, personalizada, para muitos
                contatos de uma vez: uma promoção para a base de clientes, um lembrete para todos os agendados do dia ou
                um convite para os inscritos de um evento.
              </p>
              <p>
                A forma permitida pela Meta é a <Link to="/api-oficial-whatsapp" className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-600">API Oficial do WhatsApp Business</Link>.
                Nela, cada campanha usa um <strong>template aprovado</strong>, chega também para quem não salvou o número
                da empresa e é cobrada por mensagem entregue. Disparar por chip, aparelho ou WhatsApp Web clonado viola as
                regras da Meta e leva o número ao banimento.
              </p>
              <p>
                Na ChatClean, a campanha e o atendimento moram na mesma plataforma: quem responde vira um atendimento,
                com histórico, etiqueta e lugar no funil de vendas.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <aside aria-labelledby="resumo-titulo" className="rounded-3xl border border-creme-borda bg-white p-8 shadow-sm">
              <h3 id="resumo-titulo" className="text-xl font-bold text-zinc-900">
                Em resumo
              </h3>
              <ul className="mt-5 space-y-4">
                {RESUMO.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-zinc-700">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Vantagens */}
      <section aria-labelledby="vantagens-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <TituloDeSecao id="vantagens-titulo" centro>
              Vantagens do disparo em massa <span className="text-brand-chrome">com a ChatClean</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              O alcance de uma campanha, com a segurança da API Oficial e o atendimento pronto para as respostas.
            </p>
          </Reveal>
          <StaggerGroup role="list" className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VANTAGENS.map((v) => {
              const Icone = ICONES[v.icone];
              return (
                <StaggerItem key={v.titulo} role="listitem">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <Icone aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-zinc-900">{v.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{v.texto}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* As três formas de disparar */}
      <section aria-labelledby="formas-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 max-w-3xl md:mb-16">
            <TituloDeSecao id="formas-titulo">
              Três jeitos de <span className="text-brand-chrome">disparar</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              Campanha pontual, sequência automática ou mensagem puxada por outro sistema. Eles se combinam.
            </p>
          </Reveal>
          <StaggerGroup role="list" className="grid gap-6 lg:grid-cols-3">
            {FORMAS_DE_DISPARAR.map((f) => {
              const Icone = ICONES[f.icone];
              return (
                <StaggerItem
                  key={f.recurso}
                  role="listitem"
                  className="flex flex-col rounded-3xl border border-creme-borda bg-white p-8 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-chrome text-white">
                      <Icone aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <p className="font-secundaria text-xs font-semibold uppercase tracking-[0.16em] text-brand-action">
                      {f.recurso}
                    </p>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-zinc-900">{f.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-600">{f.texto}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <Reveal className="mt-8 text-zinc-600">
            Quer ligar o seu e-commerce, CRM ou ERP aos disparos?{" "}
            <Link to="/integracoes" className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-600">
              Veja as integrações da ChatClean
            </Link>
            .
          </Reveal>
        </div>
      </section>

      {/* Para que usar */}
      <section aria-labelledby="usos-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <Reveal>
              <TituloDeSecao id="usos-titulo">
                Para que usar <span className="text-brand-chrome">disparos</span>
              </TituloDeSecao>
              <p className="mt-5 text-lg leading-relaxed text-zinc-600">
                Do varejo à clínica, a campanha certa no WhatsApp vende, lembra e traz cliente de volta.
              </p>
              <ul aria-label="Segmentos que mais usam disparo em massa" className="mt-6 flex flex-wrap gap-2">
                {SEGMENTOS.map((s) => (
                  <li key={s} className="rounded-full bg-destaque-verde px-3 py-1 text-sm font-semibold text-emerald-900">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <StaggerGroup role="list" className="grid gap-x-10 border-t border-creme-borda sm:grid-cols-2">
              {USOS.map((u) => (
                <StaggerItem key={u.titulo} role="listitem" className="border-b border-creme-borda py-7">
                  <h3 className="text-lg font-bold text-zinc-900">{u.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{u.texto}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Como funciona: uma sequência de verdade, numerada e ligada por um traço */}
      <section id="como-funciona" aria-labelledby="passos-titulo" className="scroll-mt-20 bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 max-w-3xl md:mb-16">
            <TituloDeSecao id="passos-titulo">
              Como funciona um disparo <span className="text-brand-chrome">pela API Oficial</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              Da mensagem aprovada às respostas no atendimento, em cinco passos. A equipe da ChatClean acompanha a
              primeira campanha com você.
            </p>
          </Reveal>
          <div className="relative">
            <span aria-hidden="true" className="absolute left-0 right-0 top-5 hidden h-px bg-creme-borda lg:block" />
            <StaggerGroup role="list" className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
              {PASSOS.map((passo, indice) => (
                <StaggerItem key={passo.titulo} role="listitem">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 place-items-center rounded-full bg-brand-chrome font-bold text-white shadow-[0_0_0_6px_var(--color-creme)]"
                  >
                    {indice + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-zinc-900">{passo.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{passo.texto}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* API Oficial contra não oficial */}
      <section aria-labelledby="comparativo-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-12 text-center">
            <TituloDeSecao id="comparativo-titulo" centro>
              API Oficial ou disparo <span className="text-brand-chrome">não oficial?</span>
            </TituloDeSecao>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-zinc-600">
              Ferramentas que disparam pelo WhatsApp Web, por chip ou por aparelho parecem mais baratas até o número ser
              banido, levando junto as conversas com os clientes.
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-x-auto rounded-3xl border border-creme-borda bg-white shadow-sm">
              <table className="w-full min-w-[40rem] text-left">
                <caption className="sr-only">Comparação entre disparo pela API Oficial e disparo não oficial</caption>
                <thead className="text-sm text-zinc-600">
                  <tr>
                    <th scope="col" className="px-6 py-5 font-semibold">Critério</th>
                    <th scope="col" className="bg-emerald-50 px-6 py-5 font-bold text-emerald-800">API Oficial com a ChatClean</th>
                    <th scope="col" className="px-6 py-5 font-semibold">Disparo não oficial</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-700">
                  {COMPARATIVO.map((linha) => (
                    <tr key={linha.criterio} className="border-t border-creme-borda">
                      <th scope="row" className="px-6 py-4 font-semibold text-zinc-900">{linha.criterio}</th>
                      <td className="bg-emerald-50/60 px-6 py-4">
                        <span className="flex gap-2">
                          <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                          {linha.oficial}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-500">
                        <span className="flex gap-2">
                          <X aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                          {linha.naoOficial}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quanto custa */}
      <section aria-labelledby="custo-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-10 max-w-3xl">
            <TituloDeSecao id="custo-titulo">
              Quanto custa o disparo em massa <span className="text-brand-chrome">no WhatsApp?</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              A Meta cobra <strong>por mensagem de template entregue</strong>, e o valor depende da categoria. No Brasil, a
              cobrança é em reais. Os valores aproximados de hoje:
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-x-auto rounded-3xl border border-creme-borda bg-white shadow-sm">
              <table className="w-full min-w-[36rem] text-left">
                <caption className="sr-only">Tarifas aproximadas da Meta por mensagem no Brasil</caption>
                <thead className="text-sm text-zinc-600">
                  <tr>
                    <th scope="col" className="px-6 py-5 font-semibold">Categoria</th>
                    <th scope="col" className="px-6 py-5 font-semibold">Quando se usa</th>
                    <th scope="col" className="px-6 py-5 font-semibold">Custo médio no Brasil</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-700">
                  {CUSTOS.map((c) => (
                    <tr key={c.categoria} className="border-t border-creme-borda">
                      <th scope="row" className="px-6 py-4 font-semibold text-zinc-900">{c.categoria}</th>
                      <td className="px-6 py-4">{c.quando}</td>
                      <td className="px-6 py-4 font-semibold tabular-nums text-zinc-900">{c.valor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="mt-6 grid gap-6 md:grid-cols-2">
            <p className="rounded-2xl bg-destaque-verde/70 p-6 leading-relaxed text-emerald-950">
              <strong>Na prática:</strong> uma campanha de marketing para mil contatos custa por volta de R$ 320 a R$ 350
              em tarifas da Meta. Um lembrete de utilidade para os mesmos mil contatos, cerca de R$ 40.
            </p>
            <p className="text-sm leading-relaxed text-zinc-500">
              Valores aproximados, definidos e alterados pela Meta, e que caem para volumes maiores em utilidade e
              autenticação. A proposta da ChatClean traz o detalhamento exato para a sua operação. Entenda também{" "}
              <Link to="/api-oficial-whatsapp" className="font-semibold text-emerald-700 underline underline-offset-4">
                como funciona a API Oficial do WhatsApp
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Boas práticas */}
      <section aria-labelledby="praticas-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 max-w-3xl md:mb-16">
            <TituloDeSecao id="praticas-titulo">
              Boas práticas para campanhas que <span className="text-brand-chrome">vendem</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              O que mantém a qualidade do número alta, libera limites maiores e faz o cliente responder em vez de
              bloquear.
            </p>
          </Reveal>
          <StaggerGroup role="list" className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {BOAS_PRATICAS.map((b, indice) => (
              <StaggerItem key={b.titulo} role="listitem" className="border-t-2 border-brand-chrome pt-5">
                <p aria-hidden="true" className="font-secundaria text-xs font-semibold tabular-nums tracking-[0.16em] text-brand-action">
                  {String(indice + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-bold text-zinc-900">{b.titulo}</h3>
                <p className="mt-2 leading-relaxed text-zinc-600">{b.texto}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Dúvidas: divisórias em vez de caixas */}
      <section aria-labelledby="duvidas-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal className="mb-10 text-center">
            <TituloDeSecao id="duvidas-titulo" centro>
              Perguntas frequentes sobre disparo em massa
            </TituloDeSecao>
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible className="divide-y divide-creme-borda border-y border-creme-borda">
              {PERGUNTAS.map((pergunta, indice) => (
                <AccordionItem key={pergunta.q} value={`pergunta-${indice}`} className="border-0">
                  <AccordionTrigger className="py-5 text-left text-lg font-semibold text-zinc-900 hover:no-underline">
                    {pergunta.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 leading-relaxed text-zinc-600">{pergunta.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Chamada final */}
      <section className="relative overflow-hidden aurora-bg aurora-beams px-4 py-24 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-white opacity-30" />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-black leading-[1.05] tracking-tighter text-balance text-white md:text-5xl">
            Pronto para a sua primeira campanha?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Ativamos a API Oficial, aprovamos os templates e montamos a primeira campanha com a sua equipe. Em uma conversa
            de 30 minutos, mostramos como fica na sua operação.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Passa pela landing da API Oficial, como a página da API Oficial:
                o lead fica registrado antes de a conversa começar. */}
            <Link
              to="/api-oficial"
              className="inline-flex items-center gap-2 rounded-full bg-white px-10 py-5 text-lg font-bold text-emerald-700 shadow-[0_0_50px_rgba(255,255,255,0.25)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_80px_rgba(255,255,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-900"
            >
              Quero disparar com a API Oficial
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <a
              href={LINK_DO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/40 px-8 py-5 text-lg font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Falar no WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
