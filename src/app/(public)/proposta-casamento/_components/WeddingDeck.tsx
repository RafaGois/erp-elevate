"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";

const WEDDING_WHATSAPP_URL = "https://wa.me/5549988267867";

/* ──────────────────────────────────────────────────────────────────────────
   DADOS — preencha `videoSrc` e `poster` depois. Deixados vazios de
   propósito para você completar sem mexer no layout.
   ────────────────────────────────────────────────────────────────────────── */

interface Wedding {
  couple: string;
  title: ReactNode;
  videoSrc: string;
  poster: string;
}

interface DecorFrame {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  /** largura do ornamento */
  w: string;
  /** rotação, ex.: "-5deg" */
  r: string;
  /** intensidade do parallax (quanto maior, mais se move) */
  depth: number;
  /** qual ornamento SVG usar (0–5) */
  variant: number;
  /** manter visível no mobile */
  keepMobile?: boolean;
}

/** Ornamentos gráficos ao redor do vídeo (reutilizado nas 3 dobras). */
const DECOR_LAYOUT: DecorFrame[] = [
  { top: "6%", left: "3%", w: "clamp(64px, 6.5vw, 110px)", r: "-6deg", depth: 0.7, variant: 0, keepMobile: true },
  { top: "10%", right: "4%", w: "clamp(60px, 6vw, 96px)", r: "8deg", depth: 1.0, variant: 1, keepMobile: true },
  { bottom: "9%", left: "6%", w: "clamp(72px, 7vw, 118px)", r: "5deg", depth: 0.65, variant: 4 },
  { bottom: "8%", right: "5%", w: "clamp(58px, 5.5vw, 92px)", r: "-8deg", depth: 1.15, variant: 5 },
  { top: "44%", left: "1%", w: "clamp(44px, 4.5vw, 72px)", r: "0deg", depth: 1.35, variant: 3 },
  { top: "48%", right: "1%", w: "clamp(46px, 4.5vw, 74px)", r: "0deg", depth: 1.5, variant: 2 },
];

const WEDDINGS: Wedding[] = [
  {
    couple: "Rosalina e Benoni",
    title: (
      <>
        Rosalina <em>&amp;</em> Benoni
      </>
    ),
    videoSrc: "https://youtu.be/_A4V0KMMcV4?si=XWXrujcYRCAvtEc3",
    poster: "",
  },
  {
    couple: "Maria e Claudinei",
    title: (
      <>
        Maria <em>&amp;</em> Claudinei
      </>
    ),
    videoSrc: "https://youtu.be/hmBhgzz04p4?si=UU_rPaX-5YVTr8n8",
    poster: "",
  },
  {
    couple: "Taíssa e Flávio",
    title: (
      <>
        Taíssa <em>&amp;</em> Flávio
      </>
    ),
    videoSrc: "https://youtu.be/SXQ4ggCRFQY?si=P0yMai_Q7jLlNmff",
    poster: "",
  },
];

const ROMAN = ["I", "II", "III"];

/** Registro fotográfico — galeria orgânica exibida após os filmes. */
const GALLERY_IMAGES = [
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824069/DSC01839_t4mhed.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824069/IMG_6927_qkdo3n.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824069/DSC01370-2_umsqtb.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824069/DSC01317_ifpzgh.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00696_jxm4uc.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00061_mahvtk.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00619_zkwo0i.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00505_dyrswh.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00028_ua3adi.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824068/DSC00075_hagq3f.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824067/CASAMENTO-581_tkouo2.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824067/CASAMENTO-586_ui07zi.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824066/CASAMENTO-564_trd52l.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824067/DSC00010_pkgtfw.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824066/CASAMENTO-552_rdznh0.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824066/CASAMENTO-395_yarcri.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824066/CASAMENTO-540_fhvnno.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824064/CASAMENTO-364_bnncwg.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824065/CASAMENTO-394_sqaf4z.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824064/CASAMENTO-143_gpqjlt.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824064/CASAMENTO-201_uagjub.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824064/CASAMENTO-163_hmglkq.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824064/CASAMENTO-199_ylitpy.webp",
  "https://res.cloudinary.com/dqhuetzv9/image/upload/v1784824063/CASAMENTO-36_alutzr.webp",
];

/** Pequena rotação determinística por índice — dá o ar "orgânico" ao grid. */
const tiltFor = (i: number) => {
  const seq = [-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, -1.9, 1.4];
  return seq[i % seq.length];
};

const DOTS = ["Início", "Filme I", "Filme II", "Filme III", "Galeria", "Convite"];
const TOTAL = DOTS.length;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Links do YouTube (youtu.be / youtube.com) não são arquivos de mídia —
 * a tag <video> não consegue tocá-los (fica preto). Convertemos para o
 * embed oficial nesses casos; qualquer outro link (ex.: .mp4) usa <video>.
 */
function getYoutubeEmbedSrc(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    let id: string | null = null;

    if (host === "youtu.be") {
      id = u.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (["youtube.com", "m.youtube.com", "music.youtube.com"].includes(host)) {
      if (u.pathname === "/watch") {
        id = u.searchParams.get("v");
      } else {
        const parts = u.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] ?? null;
      }
    }

    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

/* ──────────────────────── Ornamentos decorativos (SVG) ──────────────────────── */
/** Line-art delicado — anel, halo, ramo, flourish, confete e diamante. */
function Ornament({ variant }: { variant: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.15,
    strokeLinecap: "round" as const,
  };

  switch (variant) {
    case 0: // ramo delicado
      return (
        <svg viewBox="0 0 100 140" aria-hidden>
          <path d="M50 132 C 50 98, 50 64, 50 16" {...common} />
          <path d="M50 96 C 39 88, 27 84, 18 70" {...common} />
          <path d="M50 96 C 61 88, 73 84, 82 70" {...common} />
          <path d="M50 62 C 41 56, 31 52, 24 40" {...common} />
          <path d="M50 62 C 59 56, 69 52, 76 40" {...common} />
          <circle cx="50" cy="13" r="3" fill="currentColor" stroke="none" />
        </svg>
      );
    case 1: // aliança
      return (
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="52" r="30" {...common} />
          <circle cx="50" cy="17" r="2.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 2: // halo / arco
      return (
        <svg viewBox="0 0 100 60" aria-hidden>
          <path d="M12 55 A 38 38 0 1 1 88 55" {...common} />
        </svg>
      );
    case 3: // confete de pontos
      return (
        <svg viewBox="0 0 100 100" aria-hidden fill="currentColor">
          <circle cx="18" cy="28" r="2.3" />
          <circle cx="52" cy="14" r="1.5" />
          <circle cx="76" cy="42" r="2.8" />
          <circle cx="38" cy="58" r="1.7" />
          <circle cx="66" cy="76" r="2.1" />
          <circle cx="16" cy="80" r="1.4" />
        </svg>
      );
    case 4: // flourish
      return (
        <svg viewBox="0 0 140 60" aria-hidden>
          <path
            d="M4 46 C 30 10, 54 56, 80 20 C 100 -6, 120 30, 136 14"
            {...common}
          />
          <circle cx="4" cy="46" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="136" cy="14" r="1.8" fill="currentColor" stroke="none" />
        </svg>
      );
    default: // diamante
      return (
        <svg viewBox="0 0 100 100" aria-hidden>
          <path d="M50 10 L82 50 L50 90 L18 50 Z" {...common} />
          <circle cx="50" cy="50" r="2.4" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

function FilmPlayer({ src, poster }: { src?: string; poster?: string }) {
  if (!src) {
    return (
      <div className="wd-video-el wd-ph wd-ph-video" aria-hidden>
        <span className="wd-ph-ring">
          <Play size={22} strokeWidth={1.2} />
        </span>
        <span className="wd-ph-mark">Vídeo do casamento</span>
      </div>
    );
  }

  const embedSrc = getYoutubeEmbedSrc(src);
  if (embedSrc) {
    return (
      <iframe
        className="wd-video-el"
        src={embedSrc}
        title="Vídeo do casamento"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <video
      className="wd-video-el"
      src={src}
      poster={poster || undefined}
      controls
      playsInline
      preload="metadata"
    />
  );
}

/* ──────────────────────────── Dobra de vídeo ──────────────────────────── */

function WeddingSlide({ w, i }: { w: Wedding; i: number }) {
  return (
    <section className="wd-slide" aria-label={`Filme ${i + 1}`}>
      <div className="wd-stage">
        {DECOR_LAYOUT.map((d, di) => (
          <div
            key={di}
            className={`wd-frame-pos${d.keepMobile ? " wd-frame-keep" : ""}`}
            data-depth={d.depth}
            style={{
              top: d.top,
              left: d.left,
              right: d.right,
              bottom: d.bottom,
              width: d.w,
            }}
          >
            <div className="wd-frame wd-ornament" style={{ ["--r" as string]: d.r } as CSSProperties}>
              <Ornament variant={d.variant} />
            </div>
          </div>
        ))}

        <div className="wd-film-head wd-reveal">
          <p className="wd-film-index wd-serif">{ROMAN[i]}</p>
          <h2 className="wd-film-title wd-serif">{w.title}</h2>
        </div>

        <div className="wd-video-wrap wd-reveal">
          <div className="wd-video-card">
            <FilmPlayer src={w.videoSrc} poster={w.poster} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────── Dobra de galeria ──────────────────────────── */

function GalleryLightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const open = index !== null && GALLERY_IMAGES[index] != null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && index !== null && index > 0) onNavigate(index - 1);
      else if (e.key === "ArrowRight" && index !== null && index < GALLERY_IMAGES.length - 1) {
        onNavigate(index + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, onClose, onNavigate]);

  if (!mounted || !open || index === null) return null;

  const src = GALLERY_IMAGES[index];

  return createPortal(
    <div className="wd-lightbox" role="dialog" aria-modal="true" aria-label="Imagem ampliada">
      <button type="button" className="wd-lightbox-backdrop" aria-label="Fechar" onClick={onClose} />
      <button type="button" className="wd-lightbox-close" aria-label="Fechar" onClick={onClose}>
        <X size={18} strokeWidth={1.5} />
      </button>
      <span className="wd-lightbox-count">
        {index + 1} / {GALLERY_IMAGES.length}
      </span>
      {index > 0 && (
        <button
          type="button"
          className="wd-lightbox-nav wd-lightbox-prev"
          aria-label="Imagem anterior"
          onClick={() => onNavigate(index - 1)}
        >
          <ChevronLeft size={22} strokeWidth={1.4} />
        </button>
      )}
      {index < GALLERY_IMAGES.length - 1 && (
        <button
          type="button"
          className="wd-lightbox-nav wd-lightbox-next"
          aria-label="Próxima imagem"
          onClick={() => onNavigate(index + 1)}
        >
          <ChevronRight size={22} strokeWidth={1.4} />
        </button>
      )}
      <figure className="wd-lightbox-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="wd-lightbox-img" src={src} alt="" />
      </figure>
    </div>,
    document.body
  );
}

function GallerySlide() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="wd-slide wd-gallery-slide" aria-label="Galeria">
      <div className="wd-gallery-wrap">
        <header className="wd-gallery-head">
          <span className="wd-kicker wd-kicker-gold wd-reveal">Registro</span>
          <h2 className="wd-gallery-title wd-serif wd-reveal">
            Instantes de <em>luz</em>
          </h2>
          <p className="wd-gallery-sub wd-reveal">
            Algumas fotos dos casamentos que filmamos, com o mesmo olhar que
            leva para as imagens em movimento.
          </p>
        </header>

        <div className="wd-gallery-scroll">
          <div className="wd-gallery-grid">
            {GALLERY_IMAGES.map((src, i) => (
              <figure className="wd-gallery-item" key={src}>
                <button
                  type="button"
                  className="wd-gallery-card"
                  style={{ ["--t" as string]: `${tiltFor(i)}deg` }}
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Ampliar foto ${i + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="wd-gallery-img"
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <GalleryLightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}

/* ════════════════════════════════ DECK ════════════════════════════════ */

export default function WeddingDeck() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  const [index, setIndex] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  const go = useCallback(
    (i: number) => setIndex(Math.max(0, Math.min(TOTAL - 1, i))),
    []
  );
  const next = useCallback(() => setIndex((p) => Math.min(TOTAL - 1, p + 1)), []);
  const prev = useCallback(() => setIndex((p) => Math.max(0, p - 1)), []);

  /* Trava o scroll do documento enquanto o deck está montado. */
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevH = html.style.overflow;
    const prevB = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevH;
      body.style.overflow = prevB;
    };
  }, []);

  /* Esconde todos os elementos animáveis antes da intro sair (evita flash). */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.set(root.querySelectorAll(".wd-reveal"), {
      opacity: 0,
      y: 34,
      filter: "blur(8px)",
    });
    gsap.set(root.querySelectorAll(".wd-frame"), { opacity: 0 });
    gsap.set(root.querySelectorAll(".wd-gallery-item"), { opacity: 0, y: 20 });
  }, []);

  /* ── Intro "Bem-vindo" — entrada e saída, tudo em GSAP ── */
  useEffect(() => {
    const intro = introRef.current;
    if (!intro) {
      setIntroDone(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kicker = intro.querySelector(".wd-intro-kicker");
    const title = intro.querySelector(".wd-intro-title");
    const sub = intro.querySelector(".wd-intro-sub");
    const line = intro.querySelector(".wd-intro-line");

    if (reduce) {
      gsap.set(intro, { autoAlpha: 0 });
      setIntroDone(true);
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => setIntroDone(true),
    });

    tl.set(intro, { autoAlpha: 1 })
      .fromTo(line, { width: 0, opacity: 0 }, { width: 130, opacity: 1, duration: 1.1, ease: "power2.inOut" })
      .fromTo(kicker, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, "-=0.7")
      .fromTo(title, { y: 46, autoAlpha: 0, filter: "blur(10px)" }, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1.2 }, "-=0.6")
      .fromTo(sub, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, "-=0.7")
      .to({}, { duration: 1.2 })
      .to([kicker, title, sub], { y: -34, autoAlpha: 0, filter: "blur(6px)", duration: 0.85, stagger: 0.08, ease: "power3.in" })
      .to(line, { width: 0, opacity: 0, duration: 0.6, ease: "power2.in" }, "-=0.6")
      .to(intro, { autoAlpha: 0, duration: 0.9, ease: "power2.inOut" }, "-=0.25");

    return () => {
      tl.kill();
    };
  }, []);

  const getSlideWidth = useCallback(() => {
    return rootRef.current?.clientWidth || window.innerWidth;
  }, []);

  /* ── Move a trilha horizontal (apresentação) ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    gsap.to(track, {
      x: -index * getSlideWidth(),
      duration: 1.1,
      ease: "power3.inOut",
      overwrite: true,
    });
  }, [index, getSlideWidth]);

  /* Reposiciona a trilha ao redimensionar (sem animar) — inclui barra do mobile. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onResize = () => gsap.set(track, { x: -index * getSlideWidth() });
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
    };
  }, [index, getSlideWidth]);

  /* ── Reveal dos elementos da dobra ativa ── */
  useEffect(() => {
    if (!introDone) return;
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = slide.querySelectorAll<HTMLElement>(".wd-reveal");
    const frames = slide.querySelectorAll<HTMLElement>(".wd-frame");
    const photos = slide.querySelectorAll<HTMLElement>(".wd-gallery-item");

    if (reduce) {
      gsap.set(items, { opacity: 1, y: 0, filter: "none" });
      gsap.set(frames, { opacity: 1 });
      gsap.set(photos, { opacity: 1, y: 0 });
      return;
    }

    gsap.killTweensOf(items);
    gsap.set(items, { opacity: 0, y: 34, filter: "blur(8px)" });
    gsap.to(items, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
    });

    gsap.killTweensOf(frames);
    gsap.set(frames, { opacity: 0 });
    gsap.to(frames, {
      opacity: 1,
      duration: 1.3,
      ease: "power2.out",
      stagger: 0.07,
      delay: 0.15,
    });

    if (photos.length) {
      gsap.killTweensOf(photos);
      gsap.set(photos, { opacity: 0, y: 20 });
      gsap.to(photos, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.035,
        delay: 0.1,
      });
    }
  }, [index, introDone]);

  /* ── Parallax dos ornamentos conforme o cursor (só desktop / pointer fino) ── */
  useEffect(() => {
    if (!introDone) return;
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    const frames = Array.from(
      slide.querySelectorAll<HTMLElement>(".wd-frame-pos")
    );
    if (!frames.length) return;

    const RANGE = 16;
    const setters = frames.map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth || "1"),
      xTo: gsap.quickTo(el, "x", { duration: 1.35, ease: "sine.out" }),
      yTo: gsap.quickTo(el, "y", { duration: 1.35, ease: "sine.out" }),
    }));

    const onMove = (e: PointerEvent) => {
      const w = getSlideWidth();
      const h = rootRef.current?.clientHeight || window.innerHeight;
      const nx = (e.clientX / w) * 2 - 1;
      const ny = (e.clientY / h) * 2 - 1;
      setters.forEach((s) => {
        s.xTo(nx * RANGE * s.depth);
        s.yTo(ny * RANGE * s.depth);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      frames.forEach((el) => gsap.set(el, { clearProps: "x,y" }));
    };
  }, [index, introDone, getSlideWidth]);

  /* ── Teclado ── */
  useEffect(() => {
    if (!introDone) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector(".wd-lightbox")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(TOTAL - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [introDone, next, prev, go]);

  /* ── Roda do mouse vira navegação horizontal ── */
  useEffect(() => {
    if (!introDone) return;
    let lock = false;
    const onWheel = (e: WheelEvent) => {
      if (document.querySelector(".wd-lightbox")) return;
      const horizontalDominant = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const scrollEl = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".wd-gallery-scroll"
      );

      if (scrollEl && !horizontalDominant) {
        const { scrollTop, scrollHeight, clientHeight } = scrollEl;
        const atTop = scrollTop <= 1;
        const atBottom = scrollTop + clientHeight >= scrollHeight - 1;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return;
      }

      const d = horizontalDominant ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 24 || lock) return;
      lock = true;
      if (d > 0) next();
      else prev();
      window.setTimeout(() => { lock = false; }, 950);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [introDone, next, prev]);

  /* ── Swipe (touch) — ignora gesto em cima do player / botões ── */
  useEffect(() => {
    if (!introDone) return;
    const root = rootRef.current;
    if (!root) return;
    let sx = 0, sy = 0, touching = false;
    const start = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("iframe, video, a, button, .wd-video-card, .wd-lightbox, .wd-gallery-card")) {
        touching = false;
        return;
      }
      const t = e.changedTouches[0];
      sx = t.clientX;
      sy = t.clientY;
      touching = true;
    };
    const end = (e: TouchEvent) => {
      if (!touching) return;
      touching = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) next();
        else prev();
      }
    };
    root.addEventListener("touchstart", start, { passive: true });
    root.addEventListener("touchend", end, { passive: true });
    return () => {
      root.removeEventListener("touchstart", start);
      root.removeEventListener("touchend", end);
    };
  }, [introDone, next, prev]);

  return (
    <div ref={rootRef} className="wd-root">
      <div className="wd-ambient" aria-hidden />
      <div className="wd-vignette" aria-hidden />
      <div className="wd-grain" aria-hidden />

      {/* ── DECK ── */}
      <div className="wd-deck">
        <div ref={trackRef} className="wd-track">
          {/* 0 · INÍCIO */}
          <section className="wd-slide" aria-label="Início">
            <div className="wd-cover">
              <span className="wd-kicker wd-kicker-gold wd-reveal">
                Filmes de Casamento
              </span>
              <h1 className="wd-cover-title wd-serif wd-reveal">
                Histórias
                <br />
                feitas de <em>luz</em>
              </h1>
              <p className="wd-cover-sub wd-reveal">
                Três filmes feitos com calma e cuidado, para guardar o que o dia
                teve de mais verdadeiro.
              </p>
              <div className="wd-cover-hint wd-reveal">
                <span className="wd-rule" />
                <span className="wd-cover-hint-desktop">Navegue para o lado</span>
                <span className="wd-cover-hint-mobile">Deslize para o lado</span>
                <ChevronRight size={16} strokeWidth={1.4} />
              </div>
            </div>
          </section>

          {/* 1—3 · FILMES */}
          {WEDDINGS.map((w, i) => (
            <WeddingSlide key={i} w={w} i={i} />
          ))}

          {/* 4 · GALERIA */}
          <GallerySlide />

          {/* 5 · ENCERRAMENTO */}
          <section className="wd-slide" aria-label="Encerramento">
            <div className="wd-close">
              <span className="wd-kicker wd-kicker-gold wd-reveal">
                Seu dia também pode ser assim
              </span>
              <h2 className="wd-close-title wd-serif wd-reveal">
                Obrigado por <em>assistir</em>
              </h2>
              <p className="wd-close-sub wd-reveal">
                Se algo aqui tocou você, será um prazer conversar sobre o seu
                casamento.
              </p>
              <div className="wd-cta-row wd-reveal">
                <a
                  className="wd-btn"
                  href={WEDDING_WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={15} strokeWidth={1.6} />
                  Falar no WhatsApp
                </a>
                <button
                  className="wd-btn wd-btn-ghost"
                  onClick={() => go(0)}
                  type="button"
                >
                  <RotateCcw size={15} strokeWidth={1.6} />
                  Rever apresentação
                </button>
              </div>

              <div className="wd-close-brands wd-reveal" aria-label="Empresas da proposta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="wd-close-brand"
                  src="https://res.cloudinary.com/dn454izoh/image/upload/v1784842690/logo-velozo_oauhxf.png"
                  alt="Velozo"
                />
                <span className="wd-close-brands-sep" aria-hidden />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="wd-close-brand wd-close-brand-dark"
                  src="https://res.cloudinary.com/dn454izoh/image/upload/v1780591064/copy_of_img_0854_zii4ia.png"
                  alt=""
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ── CHROME (aparece após a intro) ── */}
      {introDone && (
        <>
          <div
            className="wd-progress"
            style={{ width: `${((index + 1) / TOTAL) * 100}%` }}
          />

          <header className="wd-topbar">
            <button
              type="button"
              className="wd-brand"
              onClick={() => go(0)}
              aria-label="Voltar ao início"
            >
              Início
            </button>
            <span className="wd-counter">
              <b>{pad(index + 1)}</b> de {pad(TOTAL)}
            </span>
          </header>

          <button
            type="button"
            className="wd-arrow wd-arrow-l"
            onClick={prev}
            disabled={index === 0}
            aria-label="Anterior"
          >
            <ChevronLeft size={20} strokeWidth={1.4} />
          </button>
          <button
            type="button"
            className="wd-arrow wd-arrow-r"
            onClick={next}
            disabled={index === TOTAL - 1}
            aria-label="Próximo"
          >
            <ChevronRight size={20} strokeWidth={1.4} />
          </button>

          <nav className="wd-dots" aria-label="Navegação da apresentação">
            {DOTS.map((label, i) => (
              <button
                key={label}
                type="button"
                className={`wd-dot${i === index ? " is-active" : ""}`}
                onClick={() => go(i)}
                aria-label={label}
                aria-current={i === index}
              >
                <span className="wd-dot-mark" />
                <span className="wd-dot-label">{label}</span>
              </button>
            ))}
          </nav>
        </>
      )}

      {/* ── INTRO / BEM-VINDO ── */}
      {!introDone && (
        <div ref={introRef} className="wd-intro" style={{ visibility: "hidden" }}>
          <div className="wd-intro-veil" aria-hidden />
          <span className="wd-intro-line" aria-hidden />
          <div className="wd-intro-inner">
            <p className="wd-intro-kicker">Seja bem-vindo</p>
            <h1 className="wd-intro-title wd-serif">
              Um convite à <em>luz</em>
            </h1>
            <p className="wd-intro-sub">
              Um pouco do nosso olhar sobre o casamento
              <ArrowRight
                size={14}
                strokeWidth={1.4}
                style={{ display: "inline", marginLeft: "0.5rem", verticalAlign: "middle" }}
              />
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
