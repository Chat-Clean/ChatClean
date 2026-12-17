import { paginaFixa } from "../domain/paginasFixas.js";
import {
  CUSTO_MIL, CUSTO_UNITARIO, custoTemplate, PRECO_POR_MENSAGEM, PUBLICADO_EM, REVISADO_EM,
} from "../domain/disparos.js";

/**
 * O conteúdo da página `/disparo-em-massa-whatsapp`.
 *
 * Página pilar de SEO para "disparo em massa no WhatsApp" e variações
 * ("disparo em massa WhatsApp API Oficial", "campanha de WhatsApp",
 * "envio em massa WhatsApp", "quanto custa disparo em massa"). Segue a
 * estrutura da página da API Oficial: o que é, vantagens, como funciona,
 * quanto custa, dúvidas e chamada final.
 *
 * Tudo aqui foi conferido na documentação do produto (o vault da ChatClean,
 * `Documentacao/envios/`), e o que ela não confirma não é prometido:
 * - Campanhas pela API Oficial usam template aprovado pela Meta, têm data e
 *   hora, intervalo entre envios, mídia, variável no cabeçalho, pausa,
 *   duplicação, registro opcional de ticket e envio para grupos;
 * - a lista entra colando os números, sem planilha, e a lista de bloqueio
 *   tira da campanha quem pediu para sair, inclusive por palavra-chave;
 * - as métricas mostram enviadas, entregues, lidas e respostas, com a lista
 *   por destinatário e o download em planilha;
 * - o Funil manda sequências em etapas e o Push dispara a partir de eventos
 *   de outros sistemas;
 * - o MM Lite é a API de mensagens de marketing da Meta, para números com
 *   onboarding pela Cloud API.
 * Os valores da Meta são aproximados e mudam: a página diz isso por escrito.
 *
 * Formatos e custos (revisão de 17/12/2026):
 * - os preços por mensagem entregue são os que a ChatClean usa com os
 *   clientes (vault, `Documentacao/canais/cloud-api-templates-valores.md`):
 *   a franquia mensal por empresa é separada do preço do template;
 * - os formatos são os que a ChatClean cria (vault,
 *   `Documentacao/canais/cloud-api-templates.md`: mídia, variável, botões de
 *   link, telefone e resposta rápida, carrossel e localização), com os
 *   limites da documentação da Meta (componentes de template e carrossel de
 *   mídia: corpo de até 1.024 caracteres, até 10 botões, carrossel de 2 a 10
 *   cartões, cada um com imagem ou vídeo e até 2 botões, só em marketing).
 * Cupom e oferta com contagem regressiva existem na Meta, mas não estão na
 * documentação do produto: a página não os promete.
 */

/** Os preços por mensagem entregue, em reais, usados nos textos e no simulador. */
export { PRECO_POR_MENSAGEM };

/** As duas categorias que uma campanha usa, com o custo e o que cabe em cada uma. */
export const CATEGORIAS_DE_TEMPLATE = Object.freeze([
  Object.freeze({
    chave: "marketing",
    categoria: "Marketing",
    valor: PRECO_POR_MENSAGEM.marketing,
    chamada: "Para vender e trazer o cliente de volta.",
    exemplos: Object.freeze(["Oferta e cupom", "Lançamento de produto", "Carrinho abandonado", "Convite para evento", "Reativação de quem sumiu"]),
    formatos: "Aceita todos os formatos, inclusive o carrossel.",
  }),
  Object.freeze({
    chave: "utilidade",
    categoria: "Utilidade",
    valor: PRECO_POR_MENSAGEM.utilidade,
    chamada: "Para avisar sobre algo que o cliente já tem com você.",
    exemplos: Object.freeze(["Confirmação de pedido e entrega", "Lembrete de consulta ou aula", "Vencimento de boleto", "Alerta de conta", "Confirmação de cadastro"]),
    formatos: "Texto, imagem, vídeo, documento, localização e botões, sem tom de propaganda.",
  }),
]);

/**
 * Os formatos de mensagem que dá para disparar, na ordem da vitrine. `previa`
 * escolhe a tela do celular de exemplo; `icone` é o nome no lucide-react.
 */
export const FORMATOS = Object.freeze([
  Object.freeze({
    previa: "texto",
    icone: "Type",
    nome: "Texto personalizado",
    titulo: "Cada cliente recebe a mensagem com o próprio nome.",
    texto: "Variáveis trocam o nome, o pedido, a data ou o valor de cada contato. Mil mensagens, e cada uma parece escrita só para quem lê.",
    limite: "Corpo de até 1.024 caracteres, título e rodapé de até 60.",
    categorias: "Marketing e utilidade",
  }),
  Object.freeze({
    previa: "imagem",
    icone: "Image",
    nome: "Imagem",
    titulo: "A foto do produto aparece antes de qualquer palavra.",
    texto: "Banner da promoção, foto do produto ou o cartaz do evento no topo da mensagem. É o que faz o cliente parar de rolar a tela.",
    limite: "Uma imagem no cabeçalho, com o texto e os botões embaixo.",
    categorias: "Marketing e utilidade",
  }),
  Object.freeze({
    previa: "video",
    icone: "Clapperboard",
    nome: "Vídeo",
    titulo: "Mostre o produto funcionando, dentro do WhatsApp.",
    texto: "Demonstração, depoimento de cliente ou o convite do lançamento. O vídeo toca na conversa, sem mandar o cliente para outro app.",
    limite: "Um vídeo no cabeçalho, com legenda e botões.",
    categorias: "Marketing e utilidade",
  }),
  Object.freeze({
    previa: "documento",
    icone: "FileText",
    nome: "Documento",
    titulo: "Catálogo, boleto ou contrato chegam prontos para abrir.",
    texto: "O PDF vai junto com a mensagem: o catálogo da coleção, a segunda via, o ingresso ou o cardápio da semana.",
    limite: "Um arquivo no cabeçalho, como PDF.",
    categorias: "Marketing e utilidade",
  }),
  Object.freeze({
    previa: "botoes",
    icone: "MousePointerClick",
    nome: "Botões",
    titulo: "Um toque leva o cliente para a compra.",
    texto: "Resposta rápida (Quero, Agora não), link para o site ou para o carrinho e botão de ligar. Quem lê sabe o que fazer, e você mede quem clicou.",
    limite: "Até 10 botões: resposta rápida, até 2 links e 1 de ligar.",
    categorias: "Marketing e utilidade",
  }),
  Object.freeze({
    previa: "carrossel",
    icone: "GalleryHorizontal",
    nome: "Carrossel",
    titulo: "Uma vitrine inteira numa mensagem só.",
    texto: "De 2 a 10 cartões que o cliente arrasta para o lado, cada um com a sua imagem ou vídeo, um texto curto e os seus botões. Ótimo para coleção, cardápio e imóveis.",
    limite: "De 2 a 10 cartões, cada um com imagem ou vídeo e até 2 botões.",
    categorias: "Só marketing",
  }),
  Object.freeze({
    previa: "localizacao",
    icone: "MapPin",
    nome: "Localização",
    titulo: "O endereço chega como um ponto no mapa.",
    texto: "A loja, a clínica ou o local do evento, para abrir no mapa e traçar a rota com um toque. Perfeito para lembrete de consulta e convite.",
    limite: "Um ponto no mapa no cabeçalho da mensagem.",
    categorias: "Marketing e utilidade",
  }),
]);

/** O que a ChatClean faz por quem dispara. `icone` é o nome no lucide-react. */
export const COMO_A_CHATCLEAN_AJUDA = Object.freeze([
  Object.freeze({ icone: "LayoutTemplate", titulo: "Todos os formatos, sem programar", texto: "Monte o template com imagem, vídeo, documento, botões, carrossel ou localização dentro da ChatClean e acompanhe a aprovação da Meta ali mesmo." }),
  Object.freeze({ icone: "BadgePercent", titulo: "Categoria certa, custo certo", texto: "A equipe ajuda a distinguir ofertas de avisos sobre pedidos e a enviar cada modelo à Meta na categoria adequada." }),
  Object.freeze({ icone: "CalendarClock", titulo: "Campanha no público certo", texto: "Escolha a lista e as etiquetas, a data, a hora e o intervalo entre os envios. Pause, duplique e repita a campanha que deu certo." }),
  Object.freeze({ icone: "MessagesSquare", titulo: "Resposta vira venda", texto: "Quem responde cai no CRM como atendimento, com a sua equipe ou com o agente de IA, o histórico do cliente e o lugar no funil." }),
  Object.freeze({ icone: "BarChart3", titulo: "Retorno medido", texto: "Enviadas, entregues, lidas e respostas de cada campanha, com a lista por contato e o relatório para baixar." }),
  Object.freeze({ icone: "ShieldCheck", titulo: "Controle de envios", texto: "API Oficial, lista de bloqueio, palavra-chave de saída e implantação acompanhada, da verificação da empresa ao primeiro disparo." }),
]);

/** Os valores iniciais do simulador de retorno. */
export const SIMULACAO_INICIAL = Object.freeze({ contatos: 2000, categoria: "marketing", conversao: 2, ticket: 150 });

/** O resumo que abre a página: a resposta direta para quem busca. */
export const RESUMO = Object.freeze([
  "Envio de uma mensagem para centenas ou milhares de contatos de uma vez, com agendamento e personalização.",
  "Pela API Oficial, cada campanha usa um modelo aprovado pela Meta e exige autorização dos contatos.",
  CUSTO_UNITARIO,
  "Dá para disparar texto personalizado, imagem, vídeo, documento, botões, carrossel e localização.",
  "As respostas caem na ChatClean como atendimento, com o histórico do cliente e o funil de vendas.",
]);

/** As vantagens: o que muda para a empresa. `icone` é o nome no lucide-react. */
export const VANTAGENS = Object.freeze([
  Object.freeze({
    icone: "ShieldCheck",
    titulo: "Envios pela API Oficial",
    texto: "Envie templates aprovados para contatos que autorizaram as mensagens. Acompanhe as respostas e respeite os pedidos de saída.",
  }),
  Object.freeze({
    icone: "Eye",
    titulo: "A mensagem é vista",
    texto: "O WhatsApp é o app que o seu cliente abre o dia inteiro. A campanha chega no mesmo lugar das conversas com amigos e família, e não na caixa de spam.",
  }),
  Object.freeze({
    icone: "UserRound",
    titulo: "Personalizada para cada contato",
    texto: "Variáveis como o primeiro nome entram sozinhas no texto. Mil pessoas recebem a mensagem e cada uma lê o próprio nome.",
  }),
  Object.freeze({
    icone: "Image",
    titulo: "Imagem, vídeo, documento e botões",
    texto: "Templates com mídia, botão de link, de telefone ou de resposta rápida, e carrossel de cards com produtos.",
  }),
  Object.freeze({
    icone: "CalendarClock",
    titulo: "Agendada e no ritmo certo",
    texto: "Você escolhe a data, a hora e o intervalo entre os envios. A campanha roda sozinha, e pode ser pausada e duplicada.",
  }),
  Object.freeze({
    icone: "MessagesSquare",
    titulo: "Respostas viram atendimento",
    texto: "Quem responde cai na caixa de entrada da equipe ou no chatbot, com o histórico do cliente. Nenhuma resposta se perde.",
  }),
  Object.freeze({
    icone: "BarChart3",
    titulo: "Resultado medido",
    texto: "Enviadas, entregues, lidas e respondidas, em gráfico e por destinatário, com exportação em planilha.",
  }),
  Object.freeze({
    icone: "Ban",
    titulo: "Quem pede para sair, sai",
    texto: "Lista de bloqueio própria das campanhas e saída por palavra-chave: o contato responde \"sair\" e não recebe mais.",
  }),
]);

/** As três formas de disparar na ChatClean: o que o produto faz de fato. */
export const FORMAS_DE_DISPARAR = Object.freeze([
  Object.freeze({
    icone: "Megaphone",
    recurso: "Campanhas",
    titulo: "Uma mensagem para uma lista, no dia e na hora marcados.",
    texto: "Promoção, lançamento, aviso ou convite. Escolha o template aprovado, cole os números, defina a data e acompanhe as métricas.",
  }),
  Object.freeze({
    icone: "Workflow",
    recurso: "Funil",
    titulo: "Uma sequência de mensagens que se repete sozinha.",
    texto: "Pós-venda, nutrição de leads e reativação em etapas, com intervalo entre elas. O contato entra pela etiqueta, pelo status ou pelo motivo de fechamento do atendimento.",
  }),
  Object.freeze({
    icone: "Zap",
    recurso: "Push e integrações",
    titulo: "Um evento em outro sistema dispara a mensagem.",
    texto: "Compra aprovada, carrinho abandonado, boleto gerado ou cadastro novo. O seu e-commerce, CRM ou ERP avisa a ChatClean e a mensagem sai na hora.",
  }),
]);

/** Para que as empresas usam disparo em massa. */
export const USOS = Object.freeze([
  Object.freeze({ titulo: "Promoções e datas sazonais", texto: "Black Friday, Dia das Mães, Natal e liquidações para a base inteira ou só para quem comprou." }),
  Object.freeze({ titulo: "Lançamentos e novidades", texto: "Produto novo, coleção nova ou serviço novo, com imagem e botão para o site." }),
  Object.freeze({ titulo: "Reativação de clientes", texto: "Quem não compra há meses recebe uma oferta e volta a conversar com o seu time." }),
  Object.freeze({ titulo: "Lembretes e confirmações", texto: "Consultas, aulas, reuniões, vencimentos e entregas, em template de utilidade, que custa menos." }),
  Object.freeze({ titulo: "Eventos e inscrições", texto: "Convite, confirmação de presença e aviso de última hora para os inscritos." }),
  Object.freeze({ titulo: "Pós-venda e pesquisa", texto: "Agradecimento, pedido de avaliação e pesquisa de satisfação depois da compra." }),
]);

/** Os segmentos que mais usam, para o buscador e para quem lê se reconhecer. */
export const SEGMENTOS = Object.freeze([
  "Clínicas e consultórios",
  "Escolas e cursos",
  "Lojas e e-commerce",
  "Imobiliárias",
  "Academias",
  "Restaurantes e delivery",
  "Escritórios e serviços",
  "Eventos",
]);

/** Como uma campanha sai do papel na ChatClean. */
export const PASSOS = Object.freeze([
  Object.freeze({
    titulo: "API Oficial ativa",
    texto: "O número da empresa conectado à API Oficial do WhatsApp. A ChatClean cuida da ativação com a Meta.",
  }),
  Object.freeze({
    titulo: "Template aprovado",
    texto: "A mensagem vira um modelo, na categoria marketing ou utilidade, e a Meta aprova antes do envio.",
  }),
  Object.freeze({
    titulo: "Lista de contatos",
    texto: "Cole os números ou separe o público por etiqueta. Quem está na lista de bloqueio fica de fora.",
  }),
  Object.freeze({
    titulo: "Data, hora e intervalo",
    texto: "Agende o disparo e defina o intervalo entre os envios. A campanha roda sem ninguém por perto.",
  }),
  Object.freeze({
    titulo: "Respostas e métricas",
    texto: "As respostas viram atendimento e o painel mostra entregas, leituras e respostas da campanha.",
  }),
]);

/** API Oficial contra os métodos não oficiais, linha a linha. */
export const COMPARATIVO = Object.freeze([
  Object.freeze({ criterio: "Risco de bloqueio do número", oficial: "Baixo, dentro das regras da Meta", naoOficial: "Alto: a Meta bane números que disparam fora da API" }),
  Object.freeze({ criterio: "Volume por dia", oficial: "Limite que cresce em etapas, até ilimitado", naoOficial: "Cada envio em série aumenta a chance de bloqueio" }),
  Object.freeze({ criterio: "Botões, carrossel e mídia", oficial: "Sim, em templates aprovados", naoOficial: "Limitado e instável" }),
  Object.freeze({ criterio: "Entrega, leitura e respostas", oficial: "Medidas por campanha e por contato", naoOficial: "Sem confirmação confiável" }),
  Object.freeze({ criterio: "Identidade da empresa", oficial: "Nome de exibição aprovado pela Meta", naoOficial: "Perfil comum de celular" }),
  Object.freeze({ criterio: "Vários atendentes nas respostas", oficial: "Sim, com filas e departamentos", naoOficial: "Um celular para todo mundo" }),
  Object.freeze({ criterio: "Custo", oficial: "Por mensagem entregue, previsível", naoOficial: "Chips, aparelhos e números perdidos" }),
]);

/** Boas práticas: o que separa campanha que vende de campanha que gera denúncia. */
export const BOAS_PRATICAS = Object.freeze([
  Object.freeze({ titulo: "Dispare para quem autorizou", texto: "Inclua apenas quem aceitou receber mensagens da empresa. Listas compradas aumentam o risco de denúncias e bloqueios." }),
  Object.freeze({ titulo: "Segmente o público", texto: "Separe por etiqueta: quem comprou, quem só perguntou, quem sumiu. Mensagem certa para cada grupo responde mais." }),
  Object.freeze({ titulo: "Chame pelo nome", texto: "Use as variáveis do template. Mensagem com o nome da pessoa parece conversa, não panfleto." }),
  Object.freeze({ titulo: "Dê um próximo passo claro", texto: "Um botão, uma pergunta ou um link. Quem lê precisa saber o que fazer em seguida." }),
  Object.freeze({ titulo: "Ofereça a saída", texto: "Configure a palavra-chave de bloqueio. Quem não quer receber sai, em vez de denunciar." }),
  Object.freeze({ titulo: "Escolha a categoria certa", texto: "Lembrete é utilidade, oferta é marketing. A categoria certa aprova mais rápido e custa o que deve custar." }),
  Object.freeze({ titulo: "Respeite o horário", texto: "Agende para o horário comercial do seu público. Mensagem de madrugada vira bloqueio." }),
  Object.freeze({ titulo: "Comece pelo público mais quente", texto: "Os primeiros envios para quem mais interage mantêm a qualidade do número alta e liberam limites maiores." }),
]);

export const PERGUNTAS = Object.freeze([
  Object.freeze({
    q: "É permitido fazer disparo em massa no WhatsApp?",
    a: "Sim, pela API Oficial do WhatsApp Business. A Meta permite campanhas para contatos que autorizaram receber mensagens da empresa, usando templates aprovados. O que a Meta proíbe, e bane, é disparar por aplicativos não oficiais, chips em série ou extensões que automatizam o WhatsApp Web.",
  }),
  Object.freeze({
    q: "Quantas mensagens posso enviar por dia?",
    a: "A Meta define um limite diário de contatos alcançados por campanhas, compartilhado pelos números da empresa. Ele começa menor e sobe em etapas, até ilimitado, conforme a empresa é verificada, dispara com regularidade e mantém boa qualidade, isto é, poucos bloqueios e denúncias.",
  }),
  Object.freeze({
    q: "Quanto custa um disparo em massa no WhatsApp?",
    a: `${CUSTO_UNITARIO} Multiplique o número de entregas cobradas pelo preço da categoria. O plano da plataforma e eventuais taxas de envio entram à parte.`,
  }),
  Object.freeze({
    q: "Quanto custa enviar 1.000 mensagens pelo WhatsApp?",
    a: `${CUSTO_MIL} Uma oferta para clientes é marketing. Um lembrete de consulta já marcada, sem promoção, é utilidade.`,
  }),
  Object.freeze({
    q: "Quanto custa disparar uma oferta para 10 mil clientes no WhatsApp?",
    a: `Com 10.000 entregas cobradas a ${custoTemplate("marketing")} cada, os templates de marketing custam cerca de ${custoTemplate("marketing", 10000)}. Se houver 9.000 entregas cobradas, a estimativa cai para ${custoTemplate("marketing", 9000)}. Some os custos da plataforma para fechar o orçamento.`,
  }),
  Object.freeze({
    q: "Quantas vendas preciso para cobrir o custo dos disparos?",
    a: `Divida o custo da campanha pela margem de contribuição por venda e arredonde para cima. Se os templates custarem ${custoTemplate("marketing", 1000)} e cada venda deixar R$ 30 após os custos variáveis, 11 vendas cobrem os templates. Inclua as outras despesas para saber quando a campanha se paga.`,
  }),
  Object.freeze({
    q: "O que é um template e por que ele precisa de aprovação?",
    a: "Template é o modelo da mensagem que a empresa envia para iniciar uma conversa: texto, variáveis como o nome do cliente, e opcionalmente imagem, vídeo, documento e botões. A Meta revisa cada modelo para garantir que ele segue as políticas do WhatsApp. Na ChatClean, você cria o template na própria plataforma e acompanha a aprovação.",
  }),
  Object.freeze({
    q: "Qual a diferença entre template de marketing e de utilidade?",
    a: "Marketing é tudo que promove: oferta, lançamento, convite, reativação. Utilidade é o que informa sobre algo que o cliente já tem com você: lembrete de consulta, confirmação de pedido, vencimento. Utilidade custa bem menos, mas a Meta reclassifica como marketing o template que tiver tom promocional.",
  }),
  Object.freeze({
    q: "Posso mandar imagem, vídeo e carrossel no disparo?",
    a: "Sim. Pela API Oficial, o template da campanha pode levar imagem, vídeo ou documento no topo, texto com o nome do cliente, botões de resposta, de link e de ligar, localização e até um carrossel de 2 a 10 cartões. Na ChatClean, você monta todos esses formatos na própria plataforma.",
  }),
  Object.freeze({
    q: "O que é o template carrossel do WhatsApp?",
    a: "É uma mensagem com 2 a 10 cartões que o cliente arrasta para o lado, como uma vitrine. Cada cartão tem a sua imagem ou vídeo, um texto curto e até 2 botões, como Ver produto ou Quero esse. A Meta aceita o carrossel só na categoria marketing.",
  }),
  Object.freeze({
    q: "O cliente precisa ter o meu número salvo para receber?",
    a: "Não. Pela API Oficial, a mensagem chega mesmo para quem não salvou o número da empresa, diferente da lista de transmissão do aplicativo comum.",
  }),
  Object.freeze({
    q: "Posso usar a minha planilha de contatos?",
    a: "Pode. Basta copiar e colar os números na campanha, sem precisar subir arquivo, ou selecionar os contatos da ChatClean por etiqueta. Envie apenas para quem autorizou receber mensagens da sua empresa.",
  }),
  Object.freeze({
    q: "Para onde vão as respostas da campanha?",
    a: "Para a ChatClean. A resposta vira um atendimento com o histórico do cliente, e pode cair direto num departamento, num atendente ou no chatbot com IA, que qualifica e passa para a equipe quando for a hora.",
  }),
  Object.freeze({
    q: "Como evitar que o número perca qualidade?",
    a: "Dispare para quem conhece a sua empresa, segmente o público, personalize, ofereça uma forma de sair e respeite o horário. A ChatClean tem lista de bloqueio própria das campanhas e saída por palavra-chave, para que quem não quer receber saia sem denunciar.",
  }),
  Object.freeze({
    q: "Preciso contratar outra ferramenta só para disparos?",
    a: "Não. Campanhas, funil de mensagens e disparos por integração fazem parte da ChatClean, junto com o atendimento, o CRM e o chatbot. A mesma plataforma que envia a campanha recebe e organiza as respostas.",
  }),
]);

/** O que a página declara ao buscador (a página aplica no `<head>` ao montar).
 * Vem de `PAGINAS_FIXAS`, a mesma lista que o build usa no HTML servido. */
export const METADADOS_DA_PAGINA = paginaFixa("/disparo-em-massa-whatsapp");

export const DOMINIO = "https://chatclean.com.br";
export const ID_DO_DADO_ESTRUTURADO = "ld-disparo-em-massa";

/** O dado estruturado da página: artigo, perguntas, trilha e serviço. */
export function dadoEstruturado(dominio = DOMINIO) {
  const endereco = `${dominio}${METADADOS_DA_PAGINA.caminho}`;
  const organizacao = {
    "@type": "Organization",
    name: "ChatClean",
    url: dominio,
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
        "@id": `${endereco}#artigo`,
        headline: "Disparo em massa no WhatsApp pela API Oficial",
        url: endereco,
        image: `${dominio}/imagem-padrao-do-site.png`,
        articleSection: ["Preços de templates", "Formatos", "Simulação de vendas", "Perguntas frequentes"],
        description: METADADOS_DA_PAGINA.descricao,
        inLanguage: "pt-BR",
        author: { "@type": "Organization", name: "ChatClean", url: dominio },
        publisher: organizacao,
        mainEntityOfPage: endereco,
        datePublished: PUBLICADO_EM,
        dateModified: REVISADO_EM,
        about: { "@id": `${endereco}#servico` },
      },
      {
        "@type": "Service",
        "@id": `${endereco}#servico`,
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
        "@id": `${endereco}#duvidas`,
        inLanguage: "pt-BR",
        mainEntity: PERGUNTAS.map((p) => ({
          "@type": "Question",
          name: p.q,
          acceptedAnswer: { "@type": "Answer", text: p.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${endereco}#trilha`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${dominio}/` },
          { "@type": "ListItem", position: 2, name: "Disparo em massa no WhatsApp", item: endereco },
        ],
      },
    ],
  };
}
