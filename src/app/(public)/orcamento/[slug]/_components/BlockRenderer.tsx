"use client";

import { Fragment } from "react";
import { Eye, EyeOff } from "lucide-react";
import { BudgetBlock } from "@/types/budget-content";
import {
  BLOCK_LABELS,
  BLOCK_SECTION_IDS,
  canHideBlock,
  isBlockHidden,
} from "../_lib/block-meta";
import HeroBlock from "./HeroBlock";
import SobreEmpresaBlock from "./SobreEmpresaBlock";
import ProjetoBlock from "./ProjetoBlock";
import ServicosBlock from "./ServicosBlock";
import TimelineBlock from "./TimelineBlock";
import PrecoBlock from "./PrecoBlock";
import DepoimentosBlock from "./DepoimentosBlock";
import GaleriaBlock from "./GaleriaBlock";
import PortfolioBlock from "./PortfolioBlock";
import EquipeBlock from "./EquipeBlock";
import CtaBlock from "./CtaBlock";
import TextoBlock from "./TextoBlock";
import MarqueeStrip from "./MarqueeStrip";
import CustomizacaoBlock from "./CustomizacaoBlock";
import InclusoBlock from "./InclusoBlock";

interface BlockRendererProps {
  blocks: BudgetBlock[];
  isAdmin?: boolean;
  onBlockChange?: (index: number, newData: BudgetBlock["data"]) => void;
  onBlockSave?: (index: number, newData: BudgetBlock["data"]) => void;
  onBlockHide?: (index: number) => void;
  onBlockShow?: (index: number) => void;
}

export default function BlockRenderer({
  blocks,
  isAdmin = false,
  onBlockChange,
  onBlockSave,
  onBlockHide,
  onBlockShow,
}: BlockRendererProps) {
  function change(i: number) {
    return (newData: BudgetBlock["data"]) => onBlockChange?.(i, newData);
  }

  function save(i: number) {
    return (newData: BudgetBlock["data"]) => onBlockSave?.(i, newData);
  }

  /* Dobras ocultas saem da proposta do cliente. Em modo edição elas viram um
     marcador enxuto, para o admin ver o que ficou de fora e onde. */
  const entries = blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => isAdmin || !isBlockHidden(block));

  /* Marquee após hero — storytelling light */
  function insertMarqueeAfterHero(position: number): boolean {
    return position > 0 && entries[position - 1].block.type === "hero";
  }

  return (
    <>
      {entries.map(({ block, index: i }, position) => {
        const marquee = insertMarqueeAfterHero(position);
        const sectionId = BLOCK_SECTION_IDS[block.type];

        if (isBlockHidden(block)) {
          return (
            <Fragment key={i}>
              {marquee && <MarqueeStrip dark={false} />}
              <div className="border-y border-dashed border-black/15 bg-[#f7f7f1]">
                <div className="mx-auto flex w-full max-w-[140rem] flex-wrap items-center justify-between gap-3 px-[clamp(1.5rem,4vw,5rem)] py-5">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-[#7D6B58]">
                    Dobra oculta · {BLOCK_LABELS[block.type]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBlockShow?.(i)}
                    className="flex cursor-pointer items-center gap-2 border border-black/20 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-black transition-colors hover:bg-black hover:text-white"
                  >
                    <Eye size={12} />
                    Reexibir
                  </button>
                </div>
              </div>
            </Fragment>
          );
        }

        const rendered = (() => {
          switch (block.type) {
            case "hero":
              return (
                <HeroBlock
                  key={i}
                  data={block.data}
                  blocks={blocks}
                  isAdmin={isAdmin}
                  onChange={change(i)}
                />
              );
            case "sobre_empresa":
              return (
                <SobreEmpresaBlock
                  key={i}
                  data={block.data}
                  isAdmin={isAdmin}
                  onChange={change(i)}
                />
              );
            case "projeto":
              return (
                <ProjetoBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "servicos":
              return (
                <ServicosBlock
                  key={i}
                  data={block.data}
                  isAdmin={isAdmin}
                  onChange={change(i)}
                  onSave={save(i)}
                />
              );
            case "timeline":
              return (
                <TimelineBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "preco":
              return (
                <PrecoBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "depoimentos":
              return (
                <DepoimentosBlock
                  key={i}
                  data={block.data}
                  isAdmin={isAdmin}
                  onChange={change(i)}
                />
              );
            case "galeria":
              return (
                <GaleriaBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "portfolio":
              return (
                <PortfolioBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "equipe":
              return (
                <EquipeBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "cta":
              return (
                <CtaBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "texto":
              return (
                <TextoBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            case "customizacao":
              return (
                <CustomizacaoBlock
                  key={i}
                  data={block.data}
                  isAdmin={isAdmin}
                  onChange={change(i)}
                />
              );
            case "incluso":
              return (
                <InclusoBlock key={i} data={block.data} isAdmin={isAdmin} onChange={change(i)} />
              );
            default:
              return null;
          }
        })();

        const hideControl = isAdmin && canHideBlock(block) && (
          <button
            type="button"
            onClick={() => onBlockHide?.(i)}
            className="absolute right-[clamp(1rem,3vw,2rem)] top-4 z-30 flex cursor-pointer items-center gap-2 border border-black/20 bg-white/90 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-black backdrop-blur-sm transition-colors hover:bg-black hover:text-white"
            title={`Ocultar dobra ${BLOCK_LABELS[block.type]}`}
          >
            <EyeOff size={12} />
            Ocultar
          </button>
        );

        const wrapped =
          sectionId || hideControl ? (
            <div key={i} id={sectionId} className={hideControl ? "relative" : undefined}>
              {hideControl}
              {rendered}
            </div>
          ) : (
            rendered
          );

        return (
          <Fragment key={i}>
            {marquee && <MarqueeStrip dark={false} />}
            {wrapped}
          </Fragment>
        );
      })}
    </>
  );
}
