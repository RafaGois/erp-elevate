"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Eye, EyeOff, Layers, Loader2, RotateCcw, Save } from "lucide-react";
import type Budget from "@/types/models/Budget";
import type { BudgetContent } from "@/types/budget-content";
import {
  BLOCK_LABELS,
  canHideBlock,
  countHiddenBlocks,
  isBlockHidden,
} from "../_lib/block-meta";
import useAuth from "@/hooks/use-auth";
import { UserLevel } from "@/types/enums/UserLevel";
import api from "@/lib/api";
import { toast } from "sonner";
import {
  enrichBudgetPortfolioImages,
  getBudgetTemplateByType,
} from "@/lib/data/budget-templates";
import BlockRenderer from "./BlockRenderer";
import OrcamentoEmpty from "./OrcamentoEmpty";

interface Props {
  budget: Budget; 
  isDemoMode?: boolean;
}

function normalizeContent(raw: unknown): BudgetContent | null {
  if (!raw) return null;

  let parsed: unknown = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return null;
    }
  }

  if (
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as { blocks?: unknown }).blocks)
  ) {
    return parsed as BudgetContent;
  }

  return null;
}

export default function BudgetViewClient({ budget, isDemoMode = false }: Props) {
  const { user } = useAuth();
  const isAdmin = !!user && user.level === UserLevel.ADMIN;

  const normalizedContent = normalizeContent((budget as { content?: unknown }).content);
  const template = getBudgetTemplateByType(budget.type, budget);
  const base = normalizedContent ?? template;
  const initial = base ? enrichBudgetPortfolioImages(base, budget) : null;
  const [content, setContent] = useState<BudgetContent | null>(initial);
  const [savedContent, setSavedContent] = useState<BudgetContent | null>(
    normalizedContent ? enrichBudgetPortfolioImages(normalizedContent, budget) : null
  );
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [showBlockPanel, setShowBlockPanel] = useState(false);

  const hiddenCount = content ? countHiddenBlocks(content.blocks) : 0;

  const isDirty =
    isAdmin && content !== null && JSON.stringify(content) !== JSON.stringify(savedContent);

  function buildNextContent(
    prev: BudgetContent,
    index: number,
    data: BudgetContent["blocks"][number]["data"]
  ): BudgetContent {
    const blocks = [...prev.blocks];
    blocks[index] = { ...blocks[index], data } as typeof blocks[number];
    return { ...prev, blocks };
  }

  function handleBlockChange(index: number, data: BudgetContent["blocks"][number]["data"]) {
    setContent((prev) => {
      if (!prev) return prev;
      return buildNextContent(prev, index, data);
    });
    setSaved(false);
  }

  function handleBlockSave(index: number, data: BudgetContent["blocks"][number]["data"]) {
    setContent((prev) => {
      if (!prev) return prev;
      return buildNextContent(prev, index, data);
    });

    startTransition(async () => {
      try {
        const current = content;
        if (!current) return;
        const next = buildNextContent(current, index, data);
        await api.put(`/budgets/${budget.id}`, {
          content: JSON.stringify(next),
        });
        setSavedContent(next);
        toast.success("Cards salvos com sucesso.");
        window.location.reload();
      } catch (err) {
        const error = err as { response?: { data?: string | string[] }; message?: string };
        const message = Array.isArray(error?.response?.data)
          ? error.response?.data?.[0]
          : error?.response?.data;
        toast.error(message ?? error?.message ?? "Erro ao salvar cards.");
      }
    });
  }

  function handleSave() {
    startTransition(async () => {
      try {
        await api.put(`/budgets/${budget.id}`, {
          content: JSON.stringify(content),
        });
        setSavedContent(content);
        setSaved(true);
        toast.success("Orçamento salvo com sucesso.");
        setTimeout(() => setSaved(false), 2000);
      } catch (err) {
        const error = err as { response?: { data?: string | string[] }; message?: string };
        const message = Array.isArray(error?.response?.data)
          ? error.response?.data?.[0]
          : error?.response?.data;
        toast.error(message ?? error?.message ?? "Erro ao salvar orçamento. Tente novamente.");
      }
    });
  }

  function handleReset() {
    setContent(savedContent);
    setSaved(false);
  }

  /** Marca/desmarca uma dobra como oculta. A flag só entra no link do cliente
      depois de salvar, junto com o resto do conteúdo. */
  function setBlockHidden(index: number, hidden: boolean) {
    setContent((prev) => {
      if (!prev) return prev;
      const block = prev.blocks[index];
      if (!block || !canHideBlock(block)) return prev;

      const blocks = [...prev.blocks];
      blocks[index] = { ...block, oculto: hidden } as typeof blocks[number];
      return { ...prev, blocks };
    });
    setSaved(false);
  }

  return (
    <div className="relative">
      {/* Admin ribbon */}
      {isAdmin && (
        <div className="relative z-50 bg-black text-white">
          <div className="mx-auto w-full max-w-[140rem] px-[clamp(1.5rem,4vw,5rem)] py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#D9381E] rounded-full animate-pulse" />
              <span className=" text-[0.6rem] uppercase tracking-[0.2em] text-white/60">
                Modo edição ativo
                {isDemoMode && " · dados locais"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden text-[0.6rem] uppercase tracking-[0.15em] text-white/30 sm:inline">
                Clique em qualquer texto para editar
              </span>
              {content && (
                <button
                  type="button"
                  onClick={() => setShowBlockPanel((open) => !open)}
                  className="flex cursor-pointer items-center gap-2 border border-white/20 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.15em] text-white/80 transition-colors hover:border-white/60 hover:text-white"
                >
                  <Layers size={12} />
                  Dobras
                  {hiddenCount > 0 && (
                    <span className="text-[#bdfa3c]">· {hiddenCount} oculta{hiddenCount > 1 ? "s" : ""}</span>
                  )}
                </button>
              )}
            </div>
          </div>

          {showBlockPanel && content && (
            <div className="border-t border-white/10">
              <div className="mx-auto w-full max-w-[140rem] px-[clamp(1.5rem,4vw,5rem)] py-4">
                <p className="mb-3 text-[0.6rem] uppercase tracking-[0.15em] text-white/40">
                  Dobras ocultas não aparecem para quem recebe a proposta
                </p>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {content.blocks.map((block, index) => {
                    const hidden = isBlockHidden(block);
                    const locked = !canHideBlock(block);

                    return (
                      <button
                        key={index}
                        type="button"
                        disabled={locked}
                        onClick={() => setBlockHidden(index, !hidden)}
                        title={locked ? "A capa é sempre exibida" : undefined}
                        className="flex items-center justify-between gap-3 border border-white/15 px-3 py-2 text-left transition-colors hover:border-white/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15"
                      >
                        <span
                          className={`text-[0.6rem] uppercase tracking-[0.15em] ${
                            hidden ? "text-white/40 line-through" : "text-white/80"
                          }`}
                        >
                          {BLOCK_LABELS[block.type]}
                        </span>
                        {hidden ? (
                          <EyeOff size={14} className="shrink-0 text-white/40" />
                        ) : (
                          <Eye size={14} className="shrink-0 text-[#bdfa3c]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      {content ? (
        <BlockRenderer
          blocks={content.blocks}
          isAdmin={isAdmin}
          onBlockChange={handleBlockChange}
          onBlockSave={handleBlockSave}
          onBlockHide={(index) => setBlockHidden(index, true)}
          onBlockShow={(index) => setBlockHidden(index, false)}
        />
      ) : (
        <OrcamentoEmpty />
      )}

      {/* Floating save bar */}
      <AnimatePresence>
        {isDirty && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed bottom-[clamp(1.5rem,3vw,2.5rem)] left-1/2 -translate-x-1/2 z-100"
          >
            <div className="flex items-center gap-4 bg-black text-white px-6 py-4 shadow-2xl border border-white/10">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-white/50 hover:text-white/90 transition-colors"
              >
                <RotateCcw size={12} />
                Descartar
              </button>
              <div className="w-px h-4 bg-white/20" />
              <button
                onClick={handleSave}
                disabled={isPending}
                className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-white hover:text-white/90 transition-colors disabled:opacity-50"
              >
                {isPending ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : saved ? (
                  <CheckCircle size={12} className="text-emerald-400" />
                ) : (
                  <Save size={12} />
                )}
                {isPending ? "Salvando…" : saved ? "Salvo" : "Salvar alterações"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
