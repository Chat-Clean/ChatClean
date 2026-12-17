import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Navigate, Outlet, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// /integracoes carrega sob demanda: é a página com o motion do Flow, a trilha
// e 20 logos, e quem abre a home não precisa baixar nada disso.
const Integracoes = lazy(() => import("./pages/Integracoes.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));
const Noticias = lazy(() => import("./pages/Noticias.jsx"));
const NoticiaPublica = lazy(() => import("./pages/NoticiaPublica.jsx"));
import {
  ROTA_DA_NOTICIA as ROTA_DA_NOTICIA_NO_SITE,
  ROTA_DAS_NOTICIAS as ROTA_DAS_NOTICIAS_NO_SITE,
} from "./pages/noticiasPublico.js";
const Carreiras = lazy(() => import("./pages/Carreiras.jsx"));
const VagaPublica = lazy(() => import("./pages/VagaPublica.jsx"));
const Sobre = lazy(() => import("./pages/Sobre.jsx"));
const ApiOficialWhatsApp = lazy(() => import("./pages/ApiOficialWhatsApp.jsx"));
const carregarDisparos = () => import("./pages/DisparoEmMassa.jsx");
import AnimatedRoutes from "@/components/animated/AnimatedRoutes";
const AdminBlog = lazy(() => import("./pages/AdminBlog.jsx"));
const PreVisualizacaoDePost = lazy(() => import("@/admin/blog/PreVisualizacaoDePost"));
const TelaDeCategorias = lazy(() => import("@/admin/blog/TelaDeCategorias"));
const TelaDeLeituras = lazy(() => import("@/admin/blog/TelaDeLeituras"));
const TelaDeBuscas = lazy(() => import("@/admin/blog/TelaDeBuscas"));
const TelaDeNoticias = lazy(() => import("@/admin/blog/TelaDeNoticias"));
import {
  ROTA_DAS_BUSCAS,
  ROTA_DAS_CATEGORIAS,
  ROTA_DAS_LEITURAS,
  ROTA_DAS_NOTICIAS,
  ROTA_DA_PREVIA,
  ROTA_DESCONHECIDA,
} from "@/admin/blog/rotas";
const EditorDeVaga = lazy(() => import("@/admin/carreiras/EditorDeVaga"));
const TelaDeClassificacoes = lazy(() => import("@/admin/carreiras/TelaDeClassificacoes"));
import {
  ROTA_DAS_CLASSIFICACOES,
  ROTA_DA_VAGA,
  ROTA_DA_VAGA_NOVA,
} from "@/admin/carreiras/rotas";
const SessaoProvider = lazy(() => import("./admin/shell/SessaoProvider.jsx"));
const PortaoDeSessao = lazy(() => import("./admin/shell/PortaoDeSessao.jsx"));
const TelaDeAutorizacaoDoMcp = lazy(() => import("./admin/shell/TelaDeAutorizacaoDoMcp.jsx"));
import { ROTA_DA_CONEXAO_DO_CLAUDE } from "./admin/shell/conexaoDoClaude.js";
const PoliticaPrivacidade = lazy(() => import("./pages/PoliticaPrivacidade.jsx"));
const TermosServico = lazy(() => import("./pages/TermosServico.jsx"));
const Assinar = lazy(() => import("./pages/Assinar.jsx"));
const AssinaturaRecebida = lazy(() => import("./pages/AssinaturaRecebida.jsx"));
import { CHECKOUT_ATIVO } from "@/lib/checkout";
import AvisoDeCookies from "./components/AvisoDeCookies.jsx";
import ChatbotDoSite from "./components/ChatbotDoSite.jsx";
const GarantirApiOficial = lazy(() => import("./pages/GarantirApiOficial.jsx"));
import { protegerImagens } from "@/lib/protecaoDeImagens";

protegerImagens();

// Na entrada direta, mantenha o HTML útil até a página interativa estar pronta.
// Nas demais rotas o pacote dos disparos continua sob demanda.
const raiz = document.getElementById("root");
const montar = (DisparoEmMassa) => createRoot(raiz).render(
  <StrictMode>
    <Router>
      {/* A rolagem entre rotas é do <AnimatedRoutes>: ele é quem sabe quando a
          página que sai deixou a tela. Um <ScrollToTop> solto rolava a página
          antiga na frente da pessoa, antes de a nova entrar. */}
      {/* Fora do <AnimatedRoutes> de propósito: a faixa não pertence a rota
          nenhuma, e é ela que decide se o Meta Pixel chega a carregar. */}
      <AvisoDeCookies />
      {/* A Jéssica também mora fora das rotas: uma só para o site inteiro, e
          a conversa atravessa a troca de página. Ela mesma decide onde não
          aparecer (Painel e checkout). */}
      <ChatbotDoSite />
      <AnimatedRoutes>
        <Route path="/" element={<App />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        {/* As Notícias em vídeo. Fora de `/blog/…` de propósito: lá o segundo
            segmento é o Slug de um Post, e a plataforma reescreve o endereço
            para a função que serve o artigo. */}
        <Route path={ROTA_DAS_NOTICIAS_NO_SITE} element={<Noticias />} />
        <Route path={ROTA_DA_NOTICIA_NO_SITE} element={<NoticiaPublica />} />
        <Route path="/carreiras" element={<Carreiras />} />
        <Route path="/carreiras/:slug" element={<VagaPublica />} />
        <Route
          path="/integracoes"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[rgb(8_16_12)]" />}>
              <Integracoes />
            </Suspense>
          }
        />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/api-oficial-whatsapp" element={<ApiOficialWhatsApp />} />
        {/* A página pilar de disparo em massa. Com fundo escuro enquanto
            carrega, como /integracoes: a hero dela também é escura. */}
        <Route
          path="/disparo-em-massa-whatsapp"
          element={
            <Suspense fallback={<div className="min-h-screen bg-[rgb(8_16_12)]" />}>
              <DisparoEmMassa />
            </Suspense>
          }
        />
        {/* A landing de captação. Endereço curto porque é ele que vai em
            anúncio; a página institucional continua na rota longa. */}
        <Route path="/api-oficial" element={<GarantirApiOficial />} />
        {/* A contratação. O dimensionamento chega pela querystring, escolhido
            na seção de planos — sem plano válido, a página manda de volta para
            lá em vez de adivinhar um. */}
        {/* As rotas do checkout continuam DECLARADAS com a chave desligada, e
            mandam para a home. Tirá-las da árvore deixaria `/assinar` sem
            casar com rota nenhuma, e o site não tem rota de captura: o
            resultado seria uma página em branco, que parece defeito. */}
        <Route
          path="/assinar"
          element={CHECKOUT_ATIVO ? <Assinar /> : <Navigate to="/" replace />}
        />
        {/* Para onde o Asaas devolve quem pagou. O pedido viaja na querystring,
            e a tela só LÊ o Estado: quem confirma pagamento é o webhook. */}
        <Route
          path="/assinatura/recebido"
          element={
            CHECKOUT_ATIVO ? <AssinaturaRecebida /> : <Navigate to="/" replace />
          }
        />
        {/* O portão envolve a rota, não vive dentro da página: assim o Painel
            só é montado se a sessão existir. Decidir lá dentro reproduziria o
            defeito antigo — um estado local que a própria página respeita.

            E ele está no elemento do PAI, com as telas do Painel como rotas
            filhas. Envolver cada filha seria lembrar de envolver cada filha, e o
            dia em que alguém esquecesse seria o dia em que um Post não
            publicado ficaria legível por endereço. Aqui esquecer não é uma das
            opções: quem não passa pelo portão não recebe `Outlet` nenhum. */}
        <Route
          path="/admin"
          element={
            <SessaoProvider>
              <PortaoDeSessao>
                <Outlet />
              </PortaoDeSessao>
            </SessaoProvider>
          }
        >
          <Route index element={<AdminBlog />} />
          {/* O formulário de Vaga (Story 5.4): duas filhas do mesmo portão,
              sem propriedade nenhuma. O identificador vem da rota, e a tela
              troca de Vaga pela `key` por dentro. */}
          <Route path={ROTA_DA_VAGA_NOVA} element={<EditorDeVaga />} />
          <Route path={ROTA_DA_VAGA} element={<EditorDeVaga />} />
          {/* Departamentos, Tipos e Níveis (Story 5.6): filha do mesmo
              portão, sem propriedade, antes da apanha-tudo. */}
          <Route path={ROTA_DAS_CLASSIFICACOES} element={<TelaDeClassificacoes />} />
          {/* A pré-visualização (Story 2.13): por identificador, porque
              rascunho pode não ter endereço nenhum. */}
          <Route path={ROTA_DA_PREVIA} element={<PreVisualizacaoDePost />} />
          {/* As Categorias (Story 2.14): rota IRMÃ da prévia, dentro do mesmo
              portão. Não é aba nova — uma terceira aba cairia no ramo de
              Carreiras da faixa de busca, que é módulo fora de escopo. */}
          <Route path={ROTA_DAS_CATEGORIAS} element={<TelaDeCategorias />} />
          {/* As Leituras: a evolução das leituras dos Posts. Irmã das
              Categorias, dentro do mesmo portão, antes da apanha-tudo. */}
          <Route path={ROTA_DAS_LEITURAS} element={<TelaDeLeituras />} />
          {/* As Buscas no Google: o que o Search Console mede do site, lido
              do banco. Irmã das Leituras, dentro do mesmo portão. */}
          <Route path={ROTA_DAS_BUSCAS} element={<TelaDeBuscas />} />
          {/* As Notícias: os vídeos do blog. Irmã das Categorias, dentro do
              mesmo portão, antes da apanha-tudo. */}
          <Route path={ROTA_DAS_NOTICIAS} element={<TelaDeNoticias />} />
          {/* A autorização do Claude (MCP + OAuth): o Claude abre esta tela, e
              quem está logado autoriza. Dentro do portão, antes da apanha-tudo. */}
          <Route path={ROTA_DA_CONEXAO_DO_CLAUDE} element={<TelaDeAutorizacaoDoMcp />} />
          {/* Endereço desconhecido sob o Painel cai na mesma tela de ausência.
              Sem esta filha, o pai monta, o `Outlet` fica vazio e o Autor
              recebe uma página em branco — indistinguível de "o Painel
              quebrou". */}
          <Route path={ROTA_DESCONHECIDA} element={<PreVisualizacaoDePost />} />
        </Route>
        <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
        <Route path="/termos-de-servico" element={<TermosServico />} />
      </AnimatedRoutes>
    </Router>
  </StrictMode>,
);

if (raiz.querySelector("#disparo-titulo")) {
  carregarDisparos().then(({ default: Pagina }) => montar(Pagina));
} else {
  montar(lazy(carregarDisparos));
}
