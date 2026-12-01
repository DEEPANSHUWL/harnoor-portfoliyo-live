"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Play, X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { works, categories, thumb, preview, view, type Work as W, type Category } from "@/data/works";

type Filter = "All" | Category;

function Card({ w, i, onOpen }: { w: W; i: number; onOpen: () => void }) {
  const wide = w.ratio === "16:9";
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      data-cursor="play"
      className={`group relative block w-full overflow-hidden rounded-3xl bg-panel text-left ring-1 ring-white/10 transition hover:ring-blue/60 md:cursor-none ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div className={wide ? "aspect-video" : "aspect-[4/5]"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumb(w.id, 900)}
          alt={`${w.title} — ${w.category}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      <div className="absolute left-4 top-4 flex gap-2">
        <span className="glass rounded-full px-3 py-1 text-[11px] font-medium text-white/80">{w.category}</span>
        <span className="glass rounded-full px-3 py-1 text-[11px] font-medium text-white/60">{w.ratio}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="display text-xl font-bold md:text-2xl">{w.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/60">{w.note}</p>
      </div>
      <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-black opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
        <Play size={16} className="ml-0.5 fill-current" />
      </span>
    </motion.button>
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setOn(!!(e.target as HTMLElement).closest?.('[data-cursor="play"]'));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-11 -mt-11 hidden h-22 w-22 place-items-center rounded-full bg-blue text-xs font-bold tracking-wide text-white md:grid"
    >
      PLAY
    </motion.div>
  );
}

function Lightbox({ list, index, onClose, onMove }: { list: W[]; index: number; onClose: () => void; onMove: (d: number) => void }) {
  const w = list[index];
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose, onMove]);

  const wide = w.ratio === "16:9";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={w.title}
    >
      <motion.div
        key={w.id}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`flex w-full flex-col gap-5 ${wide ? "max-w-5xl" : "max-w-4xl md:flex-row md:items-center"}`}
      >
        <div
          className={`relative mx-auto overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 ${
            wide ? "aspect-video w-full" : "aspect-[9/16] h-[min(78vh,720px)] max-w-full"
          }`}
        >
          <iframe
            src={preview(w.id)}
            title={w.title}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div className="md:max-w-xs">
          <p className="text-xs text-blue">{w.category} · {w.date}</p>
          <h3 className="display mt-2 text-3xl font-bold">{w.title}</h3>
          <p className="mt-3 text-white/70">{w.note}</p>
          <p className="mt-4 text-xs text-white/40">
            {w.folder} / {w.file}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button aria-label="Previous video" onClick={() => onMove(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
              <ChevronLeft size={18} />
            </button>
            <button aria-label="Next video" onClick={() => onMove(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 hover:bg-white/10">
              <ChevronRight size={18} />
            </button>
            <a href={view(w.id)} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm text-white/70 hover:text-white">
              Open in Drive <ExternalLink size={14} />
            </a>
          </div>
          <p className="mt-3 text-xs text-white/40">{index + 1} / {list.length}</p>
        </div>
      </motion.div>
      <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20">
        <X size={20} />
      </button>
    </motion.div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(() => {
    const l = filter === "All" ? works : works.filter((w) => w.category === filter);
    return [...l].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [filter]);

  const move = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)),
    [list.length]
  );
  const close = useCallback(() => setOpen(null), []);

  const count = (c: Filter) => (c === "All" ? works.length : works.filter((w) => w.category === c).length);

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <Cursor />
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-blue">Selected work</p>
          <h2 className="display mt-3 text-[clamp(36px,6vw,64px)] font-extrabold">Every frame, cut with intent.</h2>
        </div>
        <p className="max-w-sm text-white/60">Tap any project to watch it right here. All {works.length} videos stream straight from the archive.</p>
      </div>

      <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5" role="tablist" aria-label="Filter projects">
        {(["All", ...categories] as Filter[]).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`relative h-11 shrink-0 rounded-full px-5 text-sm font-medium transition ${
              filter === c ? "text-black" : "text-white/60 hover:text-white"
            }`}
          >
            {filter === c && (
              <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className="relative">
              {c} <span className="opacity-50">{count(c)}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid grid-flow-row-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((w, i) => (
            <Card key={w.id} w={w} i={i} onOpen={() => setOpen(i)} />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open !== null && list[open] && <Lightbox list={list} index={open} onClose={close} onMove={move} />}
      </AnimatePresence>
    </section>
  );
}
