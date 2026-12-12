import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SECTIONS = [
  {
    titulo: "1. Informações que Coletamos",
    texto: `Coletamos informações que você nos fornece diretamente ao criar uma conta, preencher formulários ou entrar em contato conosco, incluindo: nome completo, e-mail, telefone/WhatsApp, nome da empresa, cargo e outras informações de perfil.

No formulário de contratação coletamos também o CNPJ e a razão social da empresa, porque são exigidos para emitir a cobrança. No pedido de contato da API Oficial coletamos nome, e-mail, telefone, empresa e, opcionalmente, o tamanho da equipe de atendimento. Nos dois casos guardamos a versão do texto que você aceitou, a data e o endereço IP de origem, que é a prova de consentimento que a LGPD exige que possamos demonstrar.

Também coletamos automaticamente dados de uso da plataforma, como endereço IP, tipo de navegador, páginas acessadas, data e hora de acesso, e informações do dispositivo utilizado.`,
  },
  {
    titulo: "2. Como Usamos suas Informações",
    texto: `Utilizamos suas informações para:

• Fornecer, operar e melhorar nossos serviços de CRM e ChatBot;
• Processar transações e enviar avisos relacionados;
• Responder a comentários, perguntas e solicitações de suporte;
• Enviar comunicações técnicas, atualizações e alertas de segurança;
• Enviar comunicações de marketing, quando você autorizar;
• Monitorar e analisar tendências, uso e atividades relacionadas aos nossos serviços;
• Cumprir obrigações legais aplicáveis.`,
  },
  {
    titulo: "3. Compartilhamento de Informações",
    texto: `Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins comerciais próprios deles.

Podemos compartilhar suas informações nas seguintes situações:

• Com prestadores de serviços que nos auxiliam na operação da plataforma, sempre sob acordos de confidencialidade. Hoje são a Asaas, que processa as cobranças e recebe nome, e-mail, telefone, CNPJ e razão social de quem contrata, a Amazon Web Services (AWS), que hospeda a plataforma, guarda os anexos e os backups e envia os e-mails transacionais, a Meta Platforms, que entrega as mensagens de WhatsApp, Instagram e Facebook dos canais que você conecta, e o Google, que entrega as notificações do app ChatClean no celular pelo Firebase Cloud Messaging;
• Quando exigido por lei, ordem judicial ou autoridade competente;
• Para proteger os direitos, propriedade ou segurança da ChatClean, nossos clientes ou terceiros;
• Em caso de fusão, aquisição ou venda de ativos, mediante aviso prévio.`,
  },
  {
    titulo: "4. Segurança dos Dados",
    texto: `Adotamos medidas técnicas e organizacionais para proteger suas informações contra acesso não autorizado, alteração, divulgação ou destruição, incluindo:

• Criptografia de dados em trânsito (TLS/HTTPS);
• Controle de acesso baseado em funções;
• Monitoramento contínuo de segurança;
• Backups regulares e planos de recuperação.

Nenhum método de transmissão pela Internet ou armazenamento eletrônico é 100% seguro, por isso não podemos garantir segurança absoluta.`,
  },
  {
    titulo: "5. Seus Direitos (LGPD)",
    texto: `Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem o direito de:

• Confirmar a existência de tratamento de seus dados;
• Acessar seus dados pessoais;
• Corrigir dados incompletos, inexatos ou desatualizados;
• Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários;
• Solicitar a portabilidade dos dados;
• Revogar o consentimento a qualquer momento;
• Solicitar informações sobre com quem compartilhamos seus dados.

Para exercer esses direitos, entre em contato pelo e-mail: contato@chatclean.com.br`,
  },
  {
    titulo: "6. Cookies e Tecnologias de Rastreamento",
    texto: `Na sua primeira visita, o site pergunta o que você aceita. Nada opcional é carregado antes da sua resposta, e fechar o aviso sem responder mantém tudo o que é opcional desligado.

São três grupos, e esta lista descreve exatamente o que existe hoje:

• Essenciais: guardam a sua própria escolha de cookies e mantêm a sessão de quem acessa o Painel. São necessários para o site funcionar e não dependem de consentimento.
• Preferências: lembram o que você já preencheu, como o rascunho do formulário de contratação e o dimensionamento escolhido na seção de planos. Ficam apenas no seu navegador.
• Marketing: o Meta Pixel, da Meta Platforms, que mede se um anúncio trouxe você até aqui. É o único rastreador de terceiro do site, e grava os cookies _fbp e _fbc. Nesta categoria também guardamos, por até 90 dias no seu navegador, de onde você veio na primeira visita: os parâmetros de campanha do link e o site que indicou. Serve para sabermos qual anúncio funcionou quando você entra em contato dias depois; não guardamos o endereço completo de origem, só o domínio.

Não utilizamos ferramentas de análise de tráfego. Se isso mudar, este texto muda junto e você será perguntado de novo.

Você pode revisar ou retirar a sua escolha a qualquer momento em "Preferências de cookies", no rodapé de qualquer página. Ao retirar o consentimento de marketing, paramos de enviar eventos e apagamos os cookies gravados no nosso domínio; os cookies gravados pelo domínio da Meta só podem ser removidos pelas configurações do seu navegador.`,
  },
  {
    titulo: "7. Retenção de Dados",
    texto: `Mantemos suas informações pelo tempo necessário para fornecer nossos serviços e cumprir obrigações legais. Quando você encerra sua conta, podemos reter certas informações conforme exigido por lei ou para fins legítimos de negócios, como resolver disputas ou fazer cumprir nossos acordos.`,
  },
  {
    titulo: "8. Dados Tratados em Nome dos Clientes",
    texto: `Quando uma empresa usa a ChatClean para atender os próprios clientes, ela é a controladora desses dados e a ChatClean é a operadora, nos termos da LGPD. Tratamos esses dados só para prestar o serviço contratado e seguindo as instruções da empresa.

São eles: mensagens, áudios, imagens e arquivos trocados nos canais conectados; nome, telefone, e-mail e foto de perfil dos contatos; e os dados das contas conectadas, como o número e o identificador da conta do WhatsApp Business e os modelos de mensagem.

No WhatsApp, a empresa autoriza a ChatClean a acessar a conta dela pelo cadastro integrado da Meta. Usamos as permissões whatsapp_business_messaging e whatsapp_business_management só para receber e enviar as mensagens dessa conta, registrar o número e gerenciar os modelos de mensagem. Não usamos esses dados para publicidade, não os vendemos e não os compartilhamos com outras empresas.`,
  },
  {
    id: "app",
    titulo: "9. App ChatClean para Celular",
    texto: `O app ChatClean para Android e iOS serve para a equipe de uma empresa cliente atender as conversas pelo celular. Ele só funciona com uma conta já criada na plataforma; não é possível criar conta pelo app.

O app pede estas permissões, sempre na hora em que você usa o recurso, e funciona sem elas, só sem aquele recurso:

• Câmera: para tirar fotos e gravar vídeos e enviá-los numa conversa;
• Fotos e arquivos: para escolher imagens e documentos e enviá-los numa conversa;
• Microfone: para gravar mensagens de voz;
• Notificações: para avisar quando chega uma mensagem nova.

O que você fotografa, grava ou escolhe só sai do celular quando você envia numa conversa, e daí em diante é tratado como as demais mensagens da seção 8. O app não acessa sua localização nem seus contatos do celular.

Para entregar as notificações, o app gera um identificador de notificação do Firebase Cloud Messaging, do Google, e o envia à plataforma junto com o modelo, a marca, a versão do sistema e um identificador do aparelho. Esses dados servem só para mandar as notificações ao aparelho certo e são apagados quando você sai da conta no app. O texto da notificação passa pelo Google para chegar ao celular.

O app não tem anúncios e não usa ferramentas de análise ou rastreamento. Para apagar os dados do app, saia da conta e desinstale o app; para apagar a conta e os dados da plataforma, siga a seção 11.`,
  },
  {
    titulo: "10. Onde os Dados Ficam",
    texto: `A plataforma roda na Amazon Web Services, na região do Norte da Virgínia, nos Estados Unidos. Por isso há transferência internacional de dados, feita com as garantias contratuais do provedor e com as medidas de segurança da seção 4, conforme o artigo 33 da LGPD.`,
  },
  {
    id: "exclusao-de-dados",
    titulo: "11. Exclusão de Dados",
    texto: `Para pedir a exclusão dos seus dados, ou dos dados de uma conta conectada, escreva para contato@chatclean.com.br com o assunto "Exclusão de dados", informando o nome da empresa e o número ou a conta em questão. Respondemos em até 15 dias.

Desconectar o WhatsApp na plataforma interrompe na hora o nosso acesso à conta. Quando a assinatura é encerrada, apagamos as conversas, os contatos e os anexos da empresa em até 30 dias, e as cópias de segurança expiram no mesmo prazo, salvo o que a lei obrigar a guardar.`,
  },
  {
    titulo: "12. Alterações nesta Política",
    texto: `Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre alterações significativas publicando a nova política nesta página e, quando apropriado, enviando uma notificação por e-mail. Recomendamos que você revise esta política regularmente.`,
  },
  {
    titulo: "13. Contato",
    texto: `Se tiver dúvidas sobre esta Política de Privacidade ou sobre o tratamento dos seus dados, entre em contato conosco:

VALE NEGOCIOS LTDA (ChatClean), CNPJ: 57.487.327/0001-57
Av. Prudente de Morais, 5121, Lagoa Nova, Natal-RN, CEP 59064-625
E-mail: contato@chatclean.com.br
Telefone: +55 84 99890-0718`,
  },
];

export default function PoliticaPrivacidade() {
  return (
    <div className="min-h-screen bg-creme text-zinc-900 selection:bg-emerald-500 selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative aurora-bg aurora-beams pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white opacity-40 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Shield className="w-3.5 h-3.5" />
            Privacidade & Dados
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight mb-4"
          >
            Política de{" "}
            <span className="text-yellow-300">
              Privacidade
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/70 text-sm"
          >
            Última atualização: 12/12/2026
          </motion.p>
        </div>
      </section>

      {/* Conteúdo */}
      <main className="max-w-3xl mx-auto px-4 py-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-zinc-600 leading-relaxed mb-10 text-base border-l-4 border-emerald-500 pl-4"
        >
          A ChatClean está comprometida com a proteção da sua privacidade. Esta política descreve como coletamos, usamos e protegemos suas informações pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
        </motion.p>

        <div className="space-y-10">
          {SECTIONS.map((s, i) => (
            <motion.section
              key={i}
              id={s.id}
              className={s.id ? "scroll-mt-28" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
            >
              <h2 className="text-xl font-black text-zinc-900 tracking-tight mb-3">{s.titulo}</h2>
              <div className="text-zinc-600 leading-relaxed whitespace-pre-line text-sm">{s.texto}</div>
            </motion.section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-100 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao início
          </Link>
          <Link
            to="/termos-de-servico"
            className="text-sm text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            Ver Termos de Serviço →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
