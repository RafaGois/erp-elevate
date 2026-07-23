"use client";
/* eslint-disable @next/next/no-img-element */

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
} from "lucide-react";
import { ELEVATE_WHATSAPP_URL } from "@/lib/data/contact-links";

/* ──────────────────────────────────────────────────────────────────────────
   DADOS — preencha `videoSrc`, `poster` e os `src` das imagens depois.
   Deixados vazios de propósito para você completar sem mexer no layout.
   ────────────────────────────────────────────────────────────────────────── */

interface GalleryFrame {
  src: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  /** largura da moldura */
  w: string;
  /** rotação, ex.: "-5deg" */
  r: string;
  /** proporção, ex.: "3 / 4" */
  ar: string;
  /** intensidade do parallax (quanto maior, mais se move) */
  depth: number;
  /** manter visível no mobile */
  keepMobile?: boolean;
}

interface Wedding {
  couple: string;
  title: ReactNode;
  location: string;
  date: string;
  videoSrc: string;
  poster: string;
  gallery: GalleryFrame[];
}

/** Posições do "grid orgânico" ao redor do vídeo (reutilizado nas 3 dobras). */
const GALLERY_LAYOUT: Omit<GalleryFrame, "src">[] = [
  { top: "5%", left: "2%", w: "clamp(120px, 13vw, 215px)", r: "-5deg", ar: "3 / 4", depth: 0.2, keepMobile: true },
  { top: "11%", right: "3%", w: "clamp(110px, 11vw, 185px)", r: "6deg", ar: "4 / 5", depth: 0.28, keepMobile: true },
  { bottom: "7%", left: "5%", w: "clamp(130px, 13vw, 205px)", r: "4deg", ar: "5 / 4", depth: 0.18 },
  { bottom: "9%", right: "4%", w: "clamp(120px, 12vw, 195px)", r: "-6deg", ar: "3 / 4", depth: 0.32 },
  { top: "40%", left: "-1%", w: "clamp(90px, 8vw, 155px)", r: "3deg", ar: "1 / 1", depth: 0.38 },
  { top: "46%", right: "-1%", w: "clamp(90px, 8vw, 155px)", r: "-4deg", ar: "1 / 1", depth: 0.42 },
];

const makeGallery = (): GalleryFrame[] =>
  GALLERY_LAYOUT.map((g) => ({ ...g, src: "" }));

const WEDDINGS: Wedding[] = [
  {
    couple: "Casal 01",
    title: (
      <>
        Nome <em>&amp;</em> Nome
      </>
    ),
    location: "Cidade, Estado",
    date: "Mês · Ano",
    videoSrc: "https://www.youtube.com/embed/_A4V0KMMcV4?si=0hpICWKdjW5Eg73N",
    poster: "",
    gallery: makeGallery(),
  },
  {
    couple: "Casal 02",
    title: (
      <>
        Nome <em>&amp;</em> Nome
      </>
    ),
    location: "Cidade, Estado",
    date: "Mês · Ano",
    videoSrc: "",
    poster: "",
    gallery: makeGallery(),
  },
  {
    couple: "Casal 03",
    title: (
      <>
        Nome <em>&amp;</em> Nome
      </>
    ),
    location: "Cidade, Estado",
    date: "Mês · Ano",
    videoSrc: "",
    poster: "",
    gallery: makeGallery(),
  },
];

const ROMAN = ["I", "II", "III"];

const DOTS = ["Início", "Filme I", "Filme II", "Filme III", "Convite"];
const TOTAL = DOTS.length;

const pad = (n: number) => String(n).padStart(2, "0");

/** Extrai o ID de URLs youtube.com / youtu.be / shorts. */
function getYoutubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id || null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") {
        return parts[1] || null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

/** Se já for /embed/, usa a URL como veio; senão monta a partir do ID. */
function getYoutubeEmbedSrc(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" && u.pathname.startsWith("/embed/")) {
      return url;
    }
  } catch {
    return null;
  }
  const id = getYoutubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

/* ──────────────────────────── Placeholders ──────────────────────────── */

function Photo({ src, alt }: { src?: string; alt?: string }) {
  return (
    <div className="wd-photo-inner">
      {src ? (
        <img src={src} alt={alt ?? ""} className="wd-photo-img" loading="lazy" />
      ) : (
        <div className="wd-ph" aria-hidden>
          <span className="wd-ph-mark">Imagem</span>
        </div>
      )}
    </div>
  );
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
        title="YouTube video player"
        frameBorder={0}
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

function WeddingSlide({
  w,
  i,
  active,
}: {
  w: Wedding;
  i: number;
  active: boolean;
}) {
  return (
    <section className="wd-slide" aria-label={`Filme ${i + 1}`} aria-hidden={!active}>
      <div className="wd-stage">
        {w.gallery.map((g, gi) => (
          <div
            key={gi}
            className={`wd-frame-pos${g.keepMobile ? " wd-frame-keep" : ""}`}
            data-depth={g.depth}
            style={{
              top: g.top,
              left: g.left,
              right: g.right,
              bottom: g.bottom,
              width: g.w,
            }}
          >
            <div className="wd-frame" style={{ ["--r" as string]: g.r } as CSSProperties}>
              <div className="wd-photo" style={{ ["--ar" as string]: g.ar } as CSSProperties}>
                <Photo src={g.src} alt={`${w.couple} — foto ${gi + 1}`} />
              </div>
            </div>
          </div>
        ))}

        <div className="wd-film-head wd-reveal">
          <p className="wd-film-index wd-serif">{ROMAN[i]}</p>
          <h2 className="wd-film-title wd-serif">{w.title}</h2>
        </div>

        <div className="wd-video-wrap wd-reveal">
          <div className="wd-video-card">
            {/* Monta o iframe só na dobra ativa — evita falha de load em slides off-screen */}
            {active ? (
              <FilmPlayer src={w.videoSrc} poster={w.poster} />
            ) : (
              <div className="wd-video-el wd-ph wd-ph-video" aria-hidden />
            )}
          </div>
        </div>

        <p className="wd-film-meta wd-reveal">
          {w.location}
          <span className="dot">·</span>
          {w.date}
        </p>
      </div>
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

  /* ── Move a trilha horizontal (apresentação) ── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    gsap.to(track, {
      x: -index * window.innerWidth,
      duration: 1.1,
      ease: "power3.inOut",
      overwrite: true,
    });
  }, [index]);

  /* Reposiciona a trilha ao redimensionar (sem animar). */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onResize = () => gsap.set(track, { x: -index * window.innerWidth });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index]);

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

    if (reduce) {
      gsap.set(items, { opacity: 1, y: 0, filter: "none" });
      gsap.set(frames, { opacity: 1 });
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
  }, [index, introDone]);

  /* ── Parallax das imagens ao redor conforme o cursor (dobra ativa) ── */
  useEffect(() => {
    if (!introDone) return;
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index] as HTMLElement | undefined;
    if (!slide) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const frames = Array.from(
      slide.querySelectorAll<HTMLElement>(".wd-frame-pos")
    );
    if (!frames.length) return;

    const setters = frames.map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth || "1"),
      xTo: gsap.quickTo(el, "x", { duration: 4.5, ease: "sine.out" }),
      yTo: gsap.quickTo(el, "y", { duration: 4.5, ease: "sine.out" }),
    }));

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setters.forEach((s) => {
        s.xTo(nx * 1.6 * s.depth);
        s.yTo(ny * 1.6 * s.depth);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      frames.forEach((el) => gsap.set(el, { x: 0, y: 0 }));
    };
  }, [index, introDone]);

  /* ── Teclado ── */
  useEffect(() => {
    if (!introDone) return;
    const onKey = (e: KeyboardEvent) => {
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
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 24 || lock) return;
      lock = true;
      if (d > 0) next();
      else prev();
      window.setTimeout(() => { lock = false; }, 950);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [introDone, next, prev]);

  /* ── Swipe (touch) ── */
  useEffect(() => {
    if (!introDone) return;
    const root = rootRef.current;
    if (!root) return;
    let sx = 0, sy = 0, touching = false;
    const start = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      sx = t.clientX; sy = t.clientY; touching = true;
    };
    const end = (e: TouchEvent) => {
      if (!touching) return;
      touching = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) {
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
                Elevate · Filmes de Casamento
              </span>
              <h1 className="wd-cover-title wd-serif wd-reveal">
                Histórias
                <br />
                feitas de <em>luz</em>
              </h1>
              <p className="wd-cover-sub wd-reveal">
                Uma seleção de três filmes que traduzem o dia mais importante em
                imagem, tempo e emoção. Cada história, filmada com delicadeza —
                para ser revivida para sempre.
              </p>
              <div className="wd-cover-hint wd-reveal">
                <span className="wd-rule" />
                <span>Navegue para o lado</span>
                <ChevronRight size={16} strokeWidth={1.4} />
              </div>
            </div>
          </section>

          {/* 1—3 · FILMES */}
          {WEDDINGS.map((w, i) => (
            <WeddingSlide key={i} w={w} i={i} active={index === i + 1} />
          ))}

          {/* 4 · ENCERRAMENTO */}
          <section className="wd-slide" aria-label="Encerramento">
            <div className="wd-close">
              <span className="wd-kicker wd-kicker-gold wd-reveal">
                Vamos filmar a sua história
              </span>
              <h2 className="wd-close-title wd-serif wd-reveal">
                Obrigado por <em>assistir</em>
              </h2>
              <p className="wd-close-sub wd-reveal">
                Se você sentiu o que queremos transmitir, é sinal de que
                podemos criar algo lindo juntos. Vamos conversar sobre o seu
                casamento.
              </p>
              <div className="wd-cta-row wd-reveal">
                <a
                  className="wd-btn"
                  href={ELEVATE_WHATSAPP_URL}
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
              Elevate
            </button>
            <span className="wd-counter">
              <b>{pad(index + 1)}</b> — {pad(TOTAL)}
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
              Uma apresentação dos nossos filmes de casamento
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
