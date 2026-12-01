"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Play, FolderOpen } from "lucide-react";
import { site } from "@/data/site";
import { works, thumb, categories } from "@/data/works";

const vertical = works.filter((w) => w.ratio !== "16:9");
const colA = vertical.filter((_, i) => i % 2 === 0);
const colB = vertical.filter((_, i) => i % 2 === 1);

function Strip({ items, dir }: { items: typeof works; dir: "up" | "down" }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative h-full overflow-hidden">
      <div className={`${dir === "up" ? "reel-up" : "reel-down"} flex flex-col gap-3`}>
        {doubled.map((w, i) => (
          <div
            key={i}
            className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-panel ring-1 ring-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumb(w.id, 480)}
              alt=""
              loading={i < 3 ? "eager" : "lazy"}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-violet/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-40 h-[500px] w-[500px] rounded-full bg-blue/20 blur-[140px]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-16 pt-28 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            REC · {site.role}
          </motion.p>

          <h1 className="display text-[clamp(52px,10vw,124px)] font-black uppercase">
            {["Harnoor", "Singh"].map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease }}
                >
                  {word}
                  {i === 1 && <span className="text-blue">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-6 max-w-lg text-lg text-white/70 md:text-xl"
          >
            <span className="text-white">{site.tagline}</span> {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-blue px-6 font-semibold text-white shadow-[0_0_40px_-8px] shadow-blue transition hover:bg-white hover:text-black"
            >
              <Play size={16} className="fill-current" /> View my work
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 font-semibold transition hover:border-white/40 hover:bg-white/5"
            >
              Contact me <ArrowDownRight size={16} />
            </a>
            <a
              href={site.driveFolder}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm text-white/60 transition hover:text-white"
            >
              <FolderOpen size={16} /> Full archive
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex gap-10 border-t border-white/10 pt-6"
          >
            <div>
              <dt className="text-xs text-white/40">Projects</dt>
              <dd className="display text-3xl font-bold">{works.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/40">Formats</dt>
              <dd className="display text-3xl font-bold">{categories.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-white/40">Based at</dt>
              <dd className="pt-2 text-sm font-medium text-white/80">{site.base}</dd>
            </div>
          </motion.dl>
        </div>

        {/* film-strip wall */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
          className="relative hidden h-[78vh] max-h-[760px] grid-cols-2 gap-3 lg:grid"
          aria-hidden
        >
          <Strip items={colA} dir="up" />
          <div className="pt-24">
            <Strip items={colB} dir="down" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
        </motion.div>

        {/* mobile: horizontal strip */}
        <div className="-mx-5 overflow-hidden lg:hidden" aria-hidden>
          <div className="marquee flex w-max gap-3 px-5">
            {[...vertical, ...vertical].map((w, i) => (
              <div key={i} className="aspect-[9/16] w-32 shrink-0 overflow-hidden rounded-xl bg-panel ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(w.id, 320)} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
