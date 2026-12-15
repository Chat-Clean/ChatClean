import { paginaFixa } from "@/domain/paginasFixas";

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
 */

/** O resumo que abre a página: a resposta direta para quem busca. */
export const RESUMO = Object.freeze([
  "Envio de uma mensagem para centenas ou milhares de contatos de uma vez, com agendamento e personalização.",
  "Pela API Oficial, cada disparo usa um template aprovado pela Meta, sem o risco de bloqueio dos métodos não oficiais.",
  "A Meta cobra por mensagem entregue, com valor que depende da categoria (marketing, utilidade ou autenticação).",
  "As respostas caem na ChatClean como atendimento, com o histórico do cliente e o funil de vendas.",
]);

/** As vantagens: o que muda para a empresa. `icone` é o nome no lucide-react. */
export const VANTAGENS = Object.freeze([
  Object.freeze({
    icone: "ShieldCheck",
    titulo: "Sem risco de banimento",
    texto: "O disparo sai pela API Oficial da Meta, e não por chip ou WhatsApp Web clonado. O número da empresa fica protegido.",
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

/** O que a Meta cobra no Brasil, por categoria (aproximado, em reais). */
export const CUSTOS = Object.freeze([
  Object.freeze({ categoria: "Marketing", quando: "Promoções, ofertas, lançamentos, convites e reativação", valor: "cerca de R$ 0,32 a R$ 0,35 por mensagem" }),
  Object.freeze({ categoria: "Utilidade", quando: "Lembretes, confirmações, status de pedido e cobranças", valor: "cerca de R$ 0,04 por mensagem" }),
  Object.freeze({ categoria: "Autenticação", quando: "Códigos de verificação e login", valor: "cerca de R$ 0,04 por mensagem" }),
  Object.freeze({ categoria: "Serviço", quando: "Respostas dentro da janela de 24 horas depois que o cliente fala com você", valor: "Gratuito" }),
]);

/** Boas práticas: o que separa campanha que vende de campanha que gera denúncia. */
export const BOAS_PRATICAS = Object.freeze([
  Object.freeze({ titulo: "Dispare para quem autorizou", texto: "Clientes e leads que deram o número para a sua empresa. Lista comprada gera denúncia e derruba a qualidade do número." }),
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
    q: "Quanto custa um disparo em massa pelo WhatsApp?",
    a: "A Meta cobra por mensagem de template entregue, e o valor depende da categoria. No Brasil, uma mensagem de marketing custa cerca de R$ 0,32 a R$ 0,35, e uma de utilidade cerca de R$ 0,04. Uma campanha de marketing para mil contatos sai por volta de R$ 320 a R$ 350 em tarifas da Meta. As respostas dentro da janela de 24 horas são gratuitas. Os valores mudam, e a proposta da ChatClean traz o detalhamento do seu caso.",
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
    q: "O cliente precisa ter o meu número salvo para receber?",
    a: "Não. Pela API Oficial, a mensagem chega mesmo para quem não salvou o número da empresa, diferente da lista de transmissão do aplicativo comum.",
  }),
  Object.freeze({
    q: "Posso usar a minha planilha de contatos?",
    a: "Pode. Basta copiar e colar os números na campanha, sem precisar subir arquivo, ou selecionar os contatos da ChatClean por etiqueta. A recomendação é disparar só para quem autorizou receber mensagens da sua empresa.",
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

/** Data de publicação e da última revisão do conteúdo, para o dado estruturado. */
export const PUBLICADO_EM = "2026-12-15";
export const REVISADO_EM = "2026-12-15";
