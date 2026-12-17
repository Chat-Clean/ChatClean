import { CUSTO_UNITARIO } from "./domain/disparos";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card.jsx";
import { ChevronDown, Star } from "lucide-react";
import { motion } from "framer-motion";
import "./App.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Planos from "@/components/Planos";
import ChamadaApiOficial from "@/components/ChamadaApiOficial";
import ContinuarPedido from "@/components/ContinuarPedido";
import { CHECKOUT_ATIVO } from "@/lib/checkout";
import Reveal from "@/components/animated/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/animated/StaggerGroup";
import ScrollProgress from "@/components/animated/ScrollProgress";
import BackToTop from "@/components/animated/BackToTop";
import { EASE } from "@/lib/motion";

import ModernHero from "./components/animated/ModernHero";
import StatsSection from "./components/animated/StatsSection";
import BentoFeatures from "./components/animated/BentoFeatures";
import SecaoDeIntegracoes from "@/components/integracoes/SecaoDeIntegracoes";
import bomTodo from "./assets/bom-todo.webp";
import bonesRamalho from "./assets/bones-ramalho.svg";
import imobee from "./assets/imobee.svg";
import lapisDecor from "./assets/lapis-decor.webp";
import lautoCargo from "./assets/lauto-cargo.webp";
import ligaDooH from "./assets/liga-dooh.webp";
import lindaBrazil from "./assets/linda-brazil.avif";
import liv from "./assets/liv.svg";
import simplo from "./assets/simplo.webp";
import avelloz from "./assets/avelloz.svg";
import wishBones from "./assets/wish-bones.webp";
import { usePausaForaDaTela } from "@/lib/pausaForaDaTela";
import { useCarrossel } from "@/lib/useCarrossel";
import ControlesDeCarrossel from "@/components/animated/ControlesDeCarrossel";

const testimonials = [
  {
    name: "Equipe L'auto Cargo",
    company: "L'auto Cargo",
    role: "Operação de Atendimento",
    content:
      "Reunimos WhatsApp, Instagram e Facebook em um só lugar. A equipe responde mais rápido e o atendimento ficou muito mais organizado.",
    rating: 5,
  },
  {
    name: "Equipe Terra Invest Imóveis",
    company: "Terra Invest Imóveis",
    role: "Comercial",
    content:
      "Com a ChatClean, conseguimos responder clientes 24 horas por dia sem deixar nenhuma conversa sem resposta. Nossas vendas cresceram muito.",
    rating: 5,
  },
  {
    name: "Equipe Grupo Dura Mais",
    company: "Grupo Dura Mais",
    role: "Atendimento ao Cliente",
    content:
      "A mudança para o WhatsApp oficial da empresa foi tranquila e os relatórios nos ajudam a entender o que melhorar todo mês.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "O que é a ChatClean?",
    a: "A ChatClean é uma plataforma que organiza todo o atendimento da sua empresa pelo WhatsApp. Com ela, vários funcionários usam o mesmo número ao mesmo tempo, cada conversa fica registrada, e você pode criar respostas automáticas para as dúvidas mais comuns, tudo sem precisar de conhecimento técnico.",
  },
  {
    q: "Por que a ChatClean usa o WhatsApp oficial para empresas?",
    a: "O WhatsApp oficial para empresas é uma versão aprovada pelo próprio WhatsApp para uso comercial. Com ele, vários funcionários atendem pelo mesmo número sem risco de o número ser bloqueado. A ChatClean cuida de toda essa configuração para você, é só começar a usar.",
  },
  {
    q: "Existe algum custo extra por mensagem enviada?",
    a: `${CUSTO_UNITARIO} Consulte na proposta a cobrança por envio e a franquia da empresa.`,
    link: "/disparo-em-massa-whatsapp",
  },
  {
    q: "Posso ter vários atendentes no mesmo número de WhatsApp?",
    a: "Sim! Com a ChatClean, toda a sua equipe atende pelo mesmo número de WhatsApp, cada um com seu próprio acesso. Você pode criar departamentos (ex: Vendas, Suporte), transferir conversas entre atendentes e ver quem respondeu o quê, sem precisar de vários celulares ou chips.",
  },
  {
    q: "Qual a diferença do WhatsApp normal para o que a ChatClean usa?",
    a: "O WhatsApp Business que a maioria das pessoas conhece funciona só para uso individual ou em equipes muito pequenas. Já o WhatsApp que a ChatClean usa não tem esse limite: permite que uma equipe inteira atenda, automatiza respostas e não corre risco de bloqueio, mesmo enviando muitas mensagens.",
  },
  {
    q: "É difícil começar a usar a ChatClean?",
    a: "Não! Nossa equipe cuida de tudo: configura seu WhatsApp, cria os fluxos de atendimento e treina seu time. Você começa a atender em poucos dias, sem precisar de nenhum conhecimento técnico ou contratar alguém de TI.",
  },
  {
    q: "Existe prazo de fidelidade?",
    a: "Não. Sem surpresas, sem complicações. Você cancela quando quiser e reativa quando precisar, sem multa e sem burocracia.",
  },
  {
    q: "O que são os 'canais' que a ChatClean centraliza?",
    a: "São os diferentes aplicativos onde seus clientes entram em contato com você: WhatsApp, Instagram, Facebook e Telegram. A ChatClean reúne todos eles numa única tela para que sua equipe não precise ficar trocando de aplicativo durante o trabalho.",
  },
  {
    q: "O que acontece se eu não pagar a mensalidade?",
    a: "O acesso fica suspenso temporariamente, mas seus dados ficam seguros. Assim que regularizar o pagamento, tudo volta ao normal.",
  },
  {
    q: "Vocês cobram multa de cancelamento?",
    a: "Não cobramos nenhuma multa. Você pode cancelar seu plano a qualquer momento, sem custos adicionais.",
  },
  {
    q: "Como a ChatClean melhora o meu atendimento?",
    a: "Com a ChatClean, sua equipe responde mais rápido, nenhuma mensagem fica sem resposta, e um robô resolve as dúvidas mais comuns automaticamente. Você também recebe relatórios simples de entender para saber o que está funcionando bem.",
  },
  {
    q: "Com quais aplicativos a ChatClean se conecta?",
    a: "Conectamos com WhatsApp, Instagram, Facebook, Telegram e o chat do seu site. Também temos integrações com plataformas como Hotmart, Asaas, Trello e muitas outras, para encaixar no jeito que sua empresa já trabalha.",
  },
  {
    q: "Consigo responder mensagens do Instagram e Facebook pela ChatClean?",
    a: "Sim! Você gerencia tudo em uma única tela: WhatsApp, Instagram, Facebook e Telegram, sem precisar abrir cada aplicativo separado. Sua equipe economiza tempo e nenhum cliente fica sem resposta.",
  },
  {
    q: "Como funciona a cobrança dos planos?",
    a: "A cobrança é mensal, por atendente que usa a plataforma. Cada plano tem uma quantidade mínima de atendentes, e o valor acompanha o tamanho da sua equipe: se ela crescer, você adiciona atendentes quando precisar. Não cobramos taxa de implantação.",
  },
  {
    q: "Posso mudar de plano depois?",
    a: "Pode, a qualquer momento. Se a sua operação precisar de mais canais, automações ou integrações, você sobe de plano e passa a usar os novos recursos na hora. Descer de plano também é possível, sem multa.",
  },
];

// `escurecer`: o logo é claro demais e sumiria no fundo creme; o filtro o
// pinta de preto sem precisar de outra versão do arquivo.
const CLIENT_LOGOS = [
  { src: lautoCargo, nome: "L'auto Cargo", largura: 281, altura: 96 },
  { src: imobee, nome: "Imobee", largura: 1500, altura: 400 },
  { src: bonesRamalho, nome: "Bonés Ramalho", largura: 912, altura: 215 },
  { src: bomTodo, nome: "Bom Todo", largura: 150, altura: 96 },
  { src: wishBones, nome: "Wishbone Custom Caps", largura: 335, altura: 96 },
  { src: lapisDecor, nome: "Lápis Decor", largura: 340, altura: 96 },
  { src: ligaDooH, nome: "Liga DOOH", largura: 227, altura: 96, escurecer: true },
  { src: lindaBrazil, nome: "Linda Brazil", largura: 256, altura: 128, escurecer: true },
  { src: liv, nome: "LIV Energia Solar", largura: 433, altura: 168 },
  { src: simplo, nome: "Simplo Manuais Técnicos Automotivos", largura: 258, altura: 96 },
  { src: avelloz, nome: "Avelloz Motos", largura: 1910, altura: 554 },
];

function App() {
  // A esteira de logos anda em laço: fora da tela, para
  const refLogos = usePausaForaDaTela();

  // No celular os depoimentos viram carrossel de arrastar; de `md` para
  // cima voltam a ser as três colunas.
  const depoimentos = useCarrossel(testimonials.length);

  return (
    <div className="home-secoes-adiadas min-h-screen bg-creme text-zinc-900 selection:bg-emerald-500 selection:text-white">
      <ScrollProgress />
      <Navbar />

      {/* Só aparece para quem deixou uma contratação pela metade. */}
      {/* A faixa só existe para quem pode comprar. Ver `lib/checkout.js`. */}
      {CHECKOUT_ATIVO && <ContinuarPedido />}

      {/* 1. Hero verde premium */}
      <ModernHero />

      {/* Parede de logos clientes */}
      <section ref={refLogos} className="py-14 bg-creme border-y border-creme-borda">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm font-medium text-zinc-500 uppercase tracking-widest mb-8">
            +300 empresas já crescem com a ChatClean
          </p>
          <div className="logos-container">
            <div className="logos-track">
              {/* Dois grupos iguais, cada um andando a própria largura (ver
                  `.logos-grupo`). Só o primeiro é lido pelo leitor de tela;
                  a cópia fica escondida para o nome não ser lido duas vezes */}
              {[0, 1].map((grupo) => (
                <div key={grupo} className="logos-grupo" aria-hidden={grupo === 1 || undefined}>
                  {CLIENT_LOGOS.map((logo) => (
                    <img
                      key={logo.nome}
                      src={logo.src}
                      alt={grupo === 0 ? logo.nome : ""}
                      width={logo.largura}
                      height={logo.altura}
                      className={`h-12 w-auto object-contain${logo.escurecer ? " logo-escurecido" : ""}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats animados */}
      <StatsSection />

      {/* 3. Funcionalidades em Bento Grid */}
      <div id="funcionalidades">
        <BentoFeatures />
      </div>

      {/* Integrações: depois do que a ChatClean faz, antes de quem usa. */}
      <SecaoDeIntegracoes />

      {/* Depoimentos */}
      <section className="py-24 md:py-32 bg-creme relative overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-zinc-900">
              O que dizem{" "}
              <span className="text-brand-chrome">nossos clientes</span>
            </h2>
            <p className="text-zinc-600 text-lg max-w-2xl mx-auto">
              Empresas brasileiras que usam a ChatClean no dia a dia e
              viram a diferença.
            </p>
          </Reveal>

          {/* Celular: fileira que arrasta, com o próximo depoimento espiando
              na borda; da grade para cima, três colunas. */}
          <StaggerGroup
            ref={depoimentos.trilha}
            className="sem-barra-de-rolagem -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
          >
            {testimonials.map((testimonial, index) => (
              <StaggerItem key={index} className="basis-[85%] shrink-0 snap-center md:basis-auto">
                <Card className="h-full bg-white border-zinc-100 hover:border-emerald-200 green-glow card-3d transition-all duration-500">
                  <CardHeader>
                    <div className="flex space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: 0.1 + i * 0.06,
                            ease: EASE.out,
                          }}
                        >
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        </motion.div>
                      ))}
                    </div>
                    <CardDescription className="text-zinc-700 text-base leading-relaxed italic">
                      "{testimonial.content}"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-bold text-zinc-900">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                    <p className="text-sm text-emerald-600 font-medium">
                      {testimonial.company}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <ControlesDeCarrossel
            className="md:hidden"
            rotulos={testimonials.map((t) => `o depoimento da ${t.company}`)}
            indice={depoimentos.indice}
            irPara={depoimentos.irPara}
          />
        </div>
      </section>

      {/* 4. Planos — depois da prova social, antes das dúvidas */}
      {CHECKOUT_ATIVO && <Planos />}

      {/* FAQ */}
      <section id="faq" className="py-24 md:py-32 aurora-bg aurora-beams relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white opacity-30 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative">
          <Reveal className="text-center mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest mb-5">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">
              Tem alguma dúvida?
            </h2>
            <p className="text-white/75 text-lg">Respondemos as perguntas que as pessoas mais fazem</p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4">
            {/* As duas colunas são `<details>` nativos, e não o Accordion do
                Radix: ele montava as 14 respostas fechadas e media o estilo de
                cada uma ao abrir a página, o que obrigava o navegador a
                recalcular a home inteira antes da primeira tela. O `name`
                deixa uma pergunta aberta por coluna, como antes, e o texto das
                respostas continua na página para o buscador. */}
            {[
              { nome: "faq-esquerda", lista: faqs.slice(0, Math.ceil(faqs.length / 2)) },
              { nome: "faq-direita", lista: faqs.slice(Math.ceil(faqs.length / 2)) },
            ].map(({ nome, lista }) => (
              <div key={nome} className="space-y-3">
                {lista.map((faq) => (
                  <details
                    key={faq.q}
                    name={nome}
                    className="faq-pergunta group bg-emerald-800/70 border border-emerald-700/60 hover:border-emerald-600 rounded-2xl overflow-hidden px-2 transition-all duration-300 open:border-emerald-500 open:bg-emerald-800/90"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-md px-5 py-4 text-left text-sm font-semibold text-white/90 transition-colors outline-none hover:text-white group-open:text-white focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none size-4 shrink-0 translate-y-0.5 text-white/50 transition-transform duration-200 group-open:rotate-180 group-open:text-white"
                      />
                    </summary>
                    <div className="px-5 pb-4 text-white/70 leading-relaxed text-sm">
                      {faq.a}
                      {faq.link && <a className="mt-2 block font-semibold text-white underline" href={faq.link}>Simular o custo dos disparos</a>}
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. A última chamada, para quem leu o FAQ e não clicou em nada */}
      <ChamadaApiOficial />

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
