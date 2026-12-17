import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Ban,
  BarChart3,
  CalendarClock,
  Check,
  Eye,
  Image,
  Megaphone,
  MessagesSquare,
  ShieldCheck,
  UserRound,
  Workflow,
  X,
  Zap,
  BadgePercent,
  LayoutTemplate,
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
import AnimatedCounter from "@/components/animated/AnimatedCounter";
import { LINK_DO_WHATSAPP } from "@/domain/whatsapp";
import celularDisparo from "@/assets/celular-disparo.webp";
import celularDisparo560 from "@/assets/celular-disparo-560.webp";
import {
  BOAS_PRATICAS,
  CATEGORIAS_DE_TEMPLATE,
  COMO_A_CHATCLEAN_AJUDA,
  COMPARATIVO,
  FORMAS_DE_DISPARAR,
  FORMATOS,
  METADADOS_DA_PAGINA,
  PASSOS,
  PERGUNTAS,
  PRECO_POR_MENSAGEM,
  PUBLICADO_EM,
  RESUMO,
  REVISADO_EM,
  SEGMENTOS,
  SIMULACAO_INICIAL,
  USOS,
  VANTAGENS,
} from "./disparoEmMassaPublico";
import VitrineDeFormatos from "./VitrineDeFormatos";
import SimuladorDeRetorno from "./SimuladorDeRetorno";

const DOMINIO = "https://chatclean.com.br";
const ID_DO_DADO_ESTRUTURADO = "ld-disparo-em-massa";

/** Os ícones dos dados, pelo nome que o arquivo de conteúdo usa. */
const ICONES = {
  BadgePercent,
  LayoutTemplate,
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

/**
 * O celular com a campanha chegando, e o painel com o resultado dela. O
 * celular é um render 3D gerado para a página (fundo transparente, por cima
 * da aurora), flutuando devagar; o painel continua em HTML, com os números.
 * Quem pede menos movimento vê tudo parado.
 */
function CampanhaDeExemplo() {
  const semMovimento = useReducedMotion();
  const maximo = METRICAS_DE_EXEMPLO[0].valor;
  const flutuar = (amplitude, duracao, atraso = 0) =>
    semMovimento
      ? {}
      : {
          animate: { y: [0, -amplitude, 0] },
          transition: { duration: duracao, delay: atraso, repeat: Infinity, ease: "easeInOut" },
        };
  return (
    <figure className="relative mx-auto w-full max-w-md lg:mx-0">
      <figcaption className="sr-only">
        Exemplo ilustrativo de uma campanha de WhatsApp: a mensagem que o cliente recebe e o painel de resultado.
      </figcaption>

      {/* O celular em 3D */}
      <motion.div {...flutuar(14, 6)} className="relative ml-auto mr-4 w-[15rem] sm:mr-8 sm:w-[17rem] lg:w-[19rem]">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 bottom-2 top-10 -z-10 rounded-full bg-emerald-400/25 blur-3xl"
        />
        <img
          src={celularDisparo}
          srcSet={`${celularDisparo560} 560w, ${celularDisparo} 782w`}
          sizes="(min-width: 1024px) 19rem, (min-width: 640px) 17rem, 15rem"
          alt="Celular mostrando a mensagem de uma campanha de WhatsApp de uma loja: oferta de 20% com imagem, botões de resposta e a resposta do cliente"
          width="782"
          height="1455"
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.45)]"
        />
      </motion.div>

      {/* O painel da campanha, por cima do canto do celular */}
      <motion.div
        {...flutuar(8, 7, 0.8)}
        className="absolute -bottom-6 left-0 w-[15.5rem] rounded-2xl border border-white/20 bg-white/95 p-4 text-zinc-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-left-6 sm:w-[17rem]"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Campanha de exemplo</p>
        <p className="mt-0.5 text-sm font-bold">Oferta especial</p>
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
      </motion.div>
    </figure>
  );
}

/**
 * `/disparo-em-massa-whatsapp`: a página pilar de disparo em massa. Segue a
 * página da API Oficial (o que é, vantagens, como funciona, quanto custa e
 * dúvidas) com o visual das páginas internas novas: hero escura com o
 * celular em 3D, títulos em peso máximo, listas com divisórias e a entrada
 * animada da home.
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
              Imagem, vídeo, carrossel e botões no WhatsApp de milhares de clientes pela{" "}
              <strong className="text-white">API Oficial</strong>, a partir de{" "}
              <strong className="text-white">R$&nbsp;0,04 por mensagem</strong>. Templates aprovados pela Meta, campanha
              agendada e as respostas direto no CRM da ChatClean.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold text-white">
              <li className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-md">
                Utilidade · R$&nbsp;0,04
              </li>
              <li className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-md">
                Marketing · R$&nbsp;0,33
              </li>
              <li className="rounded-full border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-md">
                por mensagem entregue
              </li>
            </ul>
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

      {/* O que dá para disparar: a vitrine dos formatos, com o celular de exemplo */}
      <section aria-labelledby="formatos-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 max-w-3xl md:mb-16">
            <p className="font-secundaria text-xs font-semibold uppercase tracking-[0.16em] text-brand-action">
              Formatos de mensagem
            </p>
            <TituloDeSecao id="formatos-titulo" className="mt-3">
              Muito além do texto: <span className="text-brand-chrome">o que dá para disparar</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              Pela API Oficial, a sua campanha chega com cara de anúncio: foto, vídeo, vitrine de produtos e botão para
              comprar, direto na conversa do cliente. Tudo isso a partir de R$&nbsp;0,04 por mensagem, e a ChatClean monta
              cada formato sem você programar nada.
            </p>
          </Reveal>
          <VitrineDeFormatos formatos={FORMATOS} />
        </div>
      </section>

      {/* As três formas de disparar */}
      <section aria-labelledby="formas-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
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
      <section aria-labelledby="usos-titulo" className="bg-creme px-4 py-20 md:py-28">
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
      <section id="como-funciona" aria-labelledby="passos-titulo" className="scroll-mt-20 bg-creme-profundo px-4 py-20 md:py-28">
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
      <section aria-labelledby="comparativo-titulo" className="bg-creme px-4 py-20 md:py-28">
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

      {/* Quanto custa: as duas categorias, a conta de mil contatos e o simulador */}
      <section aria-labelledby="custo-titulo" className="bg-creme-profundo px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 max-w-3xl">
            <TituloDeSecao id="custo-titulo">
              Quanto custa o disparo em massa <span className="text-brand-chrome">no WhatsApp?</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              Menos do que um panfleto. A Meta cobra <strong>por mensagem de template entregue</strong>, em reais, e o
              valor depende da categoria do template. Mensagem que não chega não é cobrada.
            </p>
          </Reveal>

          <StaggerGroup role="list" className="grid gap-6 md:grid-cols-2">
            {CATEGORIAS_DE_TEMPLATE.map((c) => (
              <StaggerItem
                key={c.chave}
                role="listitem"
                className="relative flex flex-col rounded-3xl border border-creme-borda bg-white p-8 shadow-sm md:p-10"
              >
                {c.chave === "utilidade" ? (
                  <span className="absolute right-6 top-6 rounded-full bg-destaque-verde px-3 py-1 text-xs font-bold text-emerald-900">
                    8 vezes mais barata
                  </span>
                ) : null}
                <h3 className="font-secundaria text-sm font-semibold uppercase tracking-[0.16em] text-brand-action">
                  {c.categoria}
                </h3>
                <p className="mt-4 text-5xl font-black tracking-tight text-zinc-900 md:text-6xl">
                  <AnimatedCounter to={c.valor} decimals={2} prefix="R$ " />
                </p>
                <p className="mt-1 text-zinc-500">por mensagem entregue</p>
                <p className="mt-6 text-lg font-semibold text-zinc-900">{c.chamada}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.exemplos.map((e) => (
                    <li key={e} className="flex gap-3 text-zinc-700">
                      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      {e}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-creme-borda pt-4 text-sm text-zinc-500">{c.formatos}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* A mesma campanha nas duas categorias, para mil contatos */}
          <Reveal className="mt-6 rounded-3xl border border-creme-borda bg-white p-8 shadow-sm md:p-10">
            <h3 className="text-xl font-bold text-zinc-900">Mil contatos, na ponta do lápis</h3>
            <dl className="mt-6 space-y-5">
              {CATEGORIAS_DE_TEMPLATE.map((c) => {
                const total = c.valor * 1000;
                const maior = PRECO_POR_MENSAGEM.marketing * 1000;
                return (
                  <div key={c.chave}>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-zinc-600">{c.chave === "marketing" ? "Uma oferta com imagem e botão" : "Um lembrete ou aviso"}</dt>
                      <dd className="text-lg font-bold tabular-nums text-zinc-900">
                        {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}
                      </dd>
                    </div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-creme" aria-hidden="true">
                      <motion.div
                        className={`h-full rounded-full ${c.chave === "marketing" ? "bg-brand-chrome" : "bg-emerald-400"}`}
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${(total / maior) * 100}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.1, ease: [0.45, 0, 0.2, 1] }}
                      />
                    </div>
                  </div>
                );
              })}
            </dl>
            <p className="mt-6 rounded-2xl bg-destaque-verde/70 p-5 leading-relaxed text-emerald-950">
              <strong>Na prática:</strong> com R$&nbsp;330, a sua oferta chega com foto e botão de compra no WhatsApp de mil
              clientes. Se o ticket médio for R$&nbsp;110, três vendas já pagam a campanha inteira.
            </p>
          </Reveal>

          <Reveal className="mt-6 text-sm leading-relaxed text-zinc-500">
            Depois que o cliente responde, as mensagens do atendimento têm 1.000 gratuitas por mês por número; passando
            disso, cerca de R$&nbsp;0,035 cada. Os valores são da Meta, aproximados, e podem mudar; a proposta da ChatClean
            traz o detalhamento da sua operação. Entenda também{" "}
            <Link to="/api-oficial-whatsapp" className="font-semibold text-emerald-700 underline underline-offset-4">
              como funciona a API Oficial do WhatsApp
            </Link>
            .
          </Reveal>

          {/* Quanto pode render */}
          <Reveal className="mb-10 mt-20 max-w-3xl">
            <TituloDeSecao id="retorno-titulo">
              E quanto isso <span className="text-brand-chrome">pode render?</span>
            </TituloDeSecao>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              Mexa nos números da sua empresa e veja quantas vezes uma campanha paga o que custa.
            </p>
          </Reveal>
          <Reveal>
            <section aria-labelledby="retorno-titulo">
              <SimuladorDeRetorno precos={PRECO_POR_MENSAGEM} inicial={SIMULACAO_INICIAL} />
            </section>
          </Reveal>
        </div>
      </section>

      {/* Como a ChatClean ajuda */}
      <section aria-labelledby="ajuda-titulo" className="bg-creme px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <TituloDeSecao id="ajuda-titulo" centro>
              Como a ChatClean faz a sua campanha <span className="text-brand-chrome">render</span>
            </TituloDeSecao>
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              Disparar é a parte fácil. A ChatClean cuida do antes, com o template certo, e do depois, com quem responde.
            </p>
          </Reveal>
          <StaggerGroup role="list" className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {COMO_A_CHATCLEAN_AJUDA.map((item) => {
              const Icone = ICONES[item.icone];
              return (
                <StaggerItem key={item.titulo} role="listitem" className="border-t border-creme-borda pt-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-chrome text-white">
                    <Icone aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-zinc-900">{item.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{item.texto}</p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <Reveal className="mt-14 flex justify-center">
            <a
              href={LINK_DO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-chrome px-8 py-4 text-base font-bold text-white shadow-lg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Quero montar a minha primeira campanha
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </a>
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
