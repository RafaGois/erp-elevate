// ─── Hero ────────────────────────────────────────────────────────────────────
export interface HeroBlockData {
  titulo: string;
  subtitulo?: string;
  /** Client name shown on the left panel */
  cliente?: string;
  imagem?: string;
  /** e.g. "Proposta Comercial" */
  badge?: string;
  /** Project name shown on the left panel */
  projeto?: string;
  /** Date label */
  data?: string;
  /** Summary investment label e.g. "R$ 18.500" */
  investimento?: string;
  /** Delivery timeframe e.g. "7 semanas" */
  prazo?: string;
  /** Deliverables summary e.g. "6 entregas" */
  entregas?: string;
}

// ─── Sobre a empresa ─────────────────────────────────────────────────────────
export interface SobreEmpresaBlockData {
  titulo?: string;
  foto?: string;
  descricao: string;
  /** Short italic mission statement shown in the aside card */
  missao?: string;
  /** Legacy: renamed to diferenciais for display */
  destaques?: string[];
  diferenciais?: string[];
}

// ─── Sobre o projeto ─────────────────────────────────────────────────────────
export interface ProjetoEstatistica {
  valor: string;
  legenda: string;
}

/** Capítulo editorial (benefícios, importância, argumentação comercial) */
export interface ProjetoCapitulo {
  titulo: string;
  corpo: string;
  pontos?: string[];
}

export interface ProjetoBlockData {
  titulo?: string;
  descricao: string;
  imagem?: string;
  /** Parágrafo de abertura em destaque (abaixo do subtítulo) */
  introducao?: string;
  /** Faixa de números / destaques rápidos */
  estatisticas?: ProjetoEstatistica[];
  /** Seções com título, texto corrido e listas */
  capitulos?: ProjetoCapitulo[];
  /** Legado: mapeado para capítulos quando `capitulos` está vazio */
  objetivos?: string[];
  /** Legado: contexto ou dor alinhada a cada objetivo */
  desafios?: string[];
}

// ─── Serviços inclusos ───────────────────────────────────────────────────────
export interface ServicoItem {
  /** Display title */
  titulo?: string;
  /** Alternative field (legacy) */
  nome?: string;
  descricao?: string;
  icone?: string;
}

export interface ServicosBlockData {
  titulo?: string;
  subtitulo?: string;
  itens: ServicoItem[];
  /** Legacy alias */
  servicos?: ServicoItem[];
}

// ─── Timeline / Cronograma ───────────────────────────────────────────────────
export interface TimelineEtapa {
  fase: string;
  descricao: string;
  duracao: string;
}

/** Legacy alias */
export type TimelineItem = TimelineEtapa;

export interface TimelineBlockData {
  titulo?: string;
  etapas: TimelineEtapa[];
}

// ─── Investimento / Preço ────────────────────────────────────────────────────
export interface PacoteItem {
  nome: string;
  descricao?: string;
  valor: number;
  moeda?: string;
  parcelas?: string;
  inclui: string[];
  /** When true, this package is visually highlighted as recommended */
  destaque?: boolean;
}

export interface PrecoBlockData {
  titulo?: string;
  subtitulo?: string;
  pacotes: PacoteItem[];
  observacao?: string;
}

// ─── Depoimentos ─────────────────────────────────────────────────────────────
export interface DepoimentoItem {
  texto: string;
  autor: string;
  cargo?: string;
  foto?: string;
}

export interface DepoimentosBlockData {
  titulo?: string;
  itens: DepoimentoItem[];
}

// ─── Portfólio / Galeria ─────────────────────────────────────────────────────
export interface GaleriaBlockData {
  titulo?: string;
  imagens: { url: string; legenda?: string }[];
}

// ─── Portfólio — cases / sites entregues ─────────────────────────────────────
export interface PortfolioItem {
  titulo: string;
  descricao?: string;
  /** URL pública do projeto (abre em nova aba) */
  url?: string;
  /** Imagem de capa / screenshot */
  imagem?: string;
  /** Tags curtas: tecnologia, tipo de projeto, etc. */
  tags?: string[];
}

export interface PortfolioBlockData {
  titulo?: string;
  subtitulo?: string;
  itens: PortfolioItem[];
}

// ─── Equipe ──────────────────────────────────────────────────────────────────
export interface EquipeItem {
  nome: string;
  cargo?: string;
  foto?: string;
  bio?: string;
}

export interface EquipeBlockData {
  titulo?: string;
  membros: EquipeItem[];
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
export interface CtaBlockData {
  titulo: string;
  subtitulo?: string;
  botaoTexto?: string;
  botaoUrl?: string;
  whatsapp?: string;
  email?: string;
}

// ─── Texto livre ─────────────────────────────────────────────────────────────
export interface TextoBlockData {
  titulo?: string;
  conteudo: string;
}

// ─── Customização ────────────────────────────────────────────────────────────
export interface CustomizacaoBlockData {
  titulo?: string;
  subtitulo?: string;
}

// ─── Incluso / Ecossistema (resumo do que acompanha o produto) ────────────────
/** Visual contextual do "aparato": muda o mini-mockup exibido ao lado do item */
export type InclusoAparatoTipo =
  | "email"
  | "arte"
  | "google"
  | "avaliacao"
  | "treino"
  | "default";

export interface InclusoAparato {
  titulo: string;
  descricao: string;
  /** Controla o ícone e o mini-visual do item */
  tipo?: InclusoAparatoTipo;
  /** Texto opcional do "chip" (ex.: contato@suaempresa.com) */
  detalhe?: string;
}

export interface InclusoBlockData {
  titulo?: string;
  subtitulo?: string;
  /** Nome do produto principal (o site) */
  produtoTitulo?: string;
  produtoDescricao?: string;
  /** URL de exemplo mostrada no mock do navegador (ex.: suaempresa.com.br) */
  urlExemplo?: string;
  /** Os aparatos que acompanham o produto principal */
  itens: InclusoAparato[];
  /** Frase de fechamento que amarra tudo */
  nota?: string;
}

// ─── Union de todos os blocks ─────────────────────────────────────────────────
/**
 * Flags de exibição válidas para qualquer dobra.
 * Ausência de `oculto` significa dobra visível — orçamentos salvos antes desta
 * flag continuam aparecendo por completo.
 */
export interface BlockDisplay {
  /** Quando true, a dobra não é renderizada para quem recebe a proposta. */
  oculto?: boolean;
}

export type BudgetBlock = (
  | { type: "hero"; data: HeroBlockData }
  | { type: "sobre_empresa"; data: SobreEmpresaBlockData }
  | { type: "projeto"; data: ProjetoBlockData }
  | { type: "servicos"; data: ServicosBlockData }
  | { type: "timeline"; data: TimelineBlockData }
  | { type: "preco"; data: PrecoBlockData }
  | { type: "depoimentos"; data: DepoimentosBlockData }
  | { type: "galeria"; data: GaleriaBlockData }
  | { type: "portfolio"; data: PortfolioBlockData }
  | { type: "equipe"; data: EquipeBlockData }
  | { type: "cta"; data: CtaBlockData }
  | { type: "texto"; data: TextoBlockData }
  | { type: "customizacao"; data: CustomizacaoBlockData }
  | { type: "incluso"; data: InclusoBlockData }
) &
  BlockDisplay;

export interface BudgetContent {
  blocks: BudgetBlock[];
}
