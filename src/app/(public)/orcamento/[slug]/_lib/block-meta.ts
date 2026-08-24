import type { BudgetBlock } from "@/types/budget-content";

type BlockType = BudgetBlock["type"];

/** Nome de cada dobra exibido no painel de edição e na navegação. */
export const BLOCK_LABELS: Record<BlockType, string> = {
  hero: "Capa",
  sobre_empresa: "Sobre",
  projeto: "Projeto",
  servicos: "Serviços",
  customizacao: "Feito para você",
  incluso: "Incluso",
  timeline: "Cronograma",
  depoimentos: "Depoimentos",
  equipe: "Equipe",
  preco: "Investimento",
  galeria: "Galeria",
  portfolio: "Portfólio",
  cta: "Contato",
  texto: "Texto",
};

/** Ancoras usadas pela navegação da proposta. Dobras sem id não entram no menu. */
export const BLOCK_SECTION_IDS: Partial<Record<BlockType, string>> = {
  sobre_empresa: "sobre",
  projeto: "projeto",
  servicos: "servicos",
  customizacao: "customizacao",
  incluso: "incluso",
  timeline: "cronograma",
  depoimentos: "depoimentos",
  equipe: "equipe",
  preco: "preco",
  galeria: "galeria",
  portfolio: "portfolio",
  cta: "contato",
};

/** A capa abre a proposta e carrega cliente, projeto e investimento. */
export function canHideBlock(block: BudgetBlock): boolean {
  return block.type !== "hero";
}

export function isBlockHidden(block: BudgetBlock): boolean {
  return canHideBlock(block) && block.oculto === true;
}

export function countHiddenBlocks(blocks: BudgetBlock[]): number {
  return blocks.filter(isBlockHidden).length;
}
