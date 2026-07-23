"use client";

import { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxImage = {
  url: string;
  legenda?: string;
};

type Props = {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function ImageLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const open = index !== null && images[index] != null;
  const current = open ? images[index!] : null;
  const hasPrev = open && index! > 0;
  const hasNext = open && index! < images.length - 1;

  const goPrev = useCallback(() => {
    if (index !== null && index > 0) onNavigate(index - 1);
  }, [index, onNavigate]);

  const goNext = useCallback(() => {
    if (index !== null && index < images.length - 1) onNavigate(index + 1);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, goPrev, goNext]);

  if (!mounted || !open || !current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={current.legenda || "Imagem ampliada"}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        aria-label="Fechar"
        onClick={onClose}
      />

      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-black/70 sm:top-6 sm:right-6"
        aria-label="Fechar"
      >
        <X size={18} strokeWidth={1.6} />
      </button>

      {images.length > 1 && (
        <span className="absolute top-5 left-1/2 z-20 -translate-x-1/2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/65 sm:top-7">
          {index! + 1} / {images.length}
        </span>
      )}

      {hasPrev && (
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-black/70 sm:left-6"
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={24} strokeWidth={1.5} />
        </button>
      )}

      {hasNext && (
        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-black/70 sm:right-6"
          aria-label="Próxima imagem"
        >
          <ChevronRight size={24} strokeWidth={1.5} />
        </button>
      )}

      <figure className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-14 py-16 sm:px-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.url}
          src={current.url}
          alt={current.legenda || "Imagem ampliada"}
          className="max-h-[min(88vh,960px)] max-w-[min(96vw,1400px)] h-auto w-auto object-contain shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65)]"
        />
        {current.legenda && (
          <figcaption className="max-w-xl px-4 text-center font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/75">
            {current.legenda}
          </figcaption>
        )}
      </figure>
    </div>,
    document.body
  );
}
