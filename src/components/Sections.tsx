"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  PartyPopper,
  Trophy,
  Clapperboard,
  Music2,
  Scissors,
  Mail,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
  FolderOpen,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { site } from "@/data/site";
import { works, thumb, categories } from "@/data/works";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Marquee band ───────────── */
export function Band() {
  const words = [...categories, ...categories];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-panel/60 py-5" aria-hidden>
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap">
        {words.map((w, i) => (
          <span key={i} className="display flex items-center gap-10 text-2xl font-bold text-white/80 md:text-4xl">
            {w}
            <span className="h-2 w-2 rounded-full bg-blue" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── About ───────────── */
export function About() {
  const portrait = works.find((w) => w.title === "Arches") ?? works[0];
  const byCat = categories.map((c) => ({ c, n: works.filter((w) => w.category === c).length }));
  const max = Math.max(...byCat.map((b) => b.n));

  return (
    <section id="about" className="relative overflow-x-clip mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="relative">
          <div className="pointer-events-none absolute -inset-2 md:-inset-6 rounded-[40px] bg-gradient-to-br from-blue/25 via-violet/15 to-transparent blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] ring-1 ring-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(portrait.id, 1000)} alt="Harnoor Singh on set" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
              <p className="font-mono text-xs text-white/60">00:00:12:08 · {portrait.title}</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm text-blue">About</p>
            <h2 className="display mt-3 text-[clamp(36px,5.5vw,60px)] font-extrabold">
              Behind the camera, and in the edit.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-lg text-white/70">
              <p>
                I&apos;m <span className="text-white">Harnoor Singh</span>, a videographer and editor working on client
                projects while studying at {site.base}. I handle a project end to end — planning the shots, filming, and
                cutting the final piece.
              </p>
              <p>
                My work ranges from brand ads for local businesses and full event coverage for Herbalife team meets, to
                sports edits, lyric videos, a short film and personal cinematic reels.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass mt-10 rounded-3xl p-6">
              <p className="mb-4 text-sm text-white/50">Projects in this portfolio, by format</p>
              <ul className="space-y-3">
                {byCat.map(({ c, n }) => (
                  <li key={c} className="grid grid-cols-[8.5rem_1fr_1.5rem] items-center gap-3 text-sm">
                    <span className="text-white/80">{c}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-white/5">
                      <motion.span
                        className="block h-full rounded-full bg-gradient-to-r from-blue to-violet"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(n / max) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease }}
                      />
                    </span>
                    <span className="text-right tabular-nums text-white/60">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Services ───────────── */
const services = [
  { icon: Megaphone, title: "Brand & product ads", text: "Short, punchy ads for cafés, products and local businesses — made for Reels and Shorts." },
  { icon: PartyPopper, title: "Event coverage", text: "Corporate meets, team recognitions, parties and stage events, delivered as highlight reels." },
  { icon: Trophy, title: "Sports edits", text: "Player edits and training reels with stylised looks and beat-synced cuts." },
  { icon: Clapperboard, title: "Cinematic reels", text: "Mood-driven pieces built on light, location and composition." },
  { icon: Music2, title: "Music & lyric videos", text: "Lyric videos with kinetic typography and music-led edits." },
  { icon: Scissors, title: "Editing only", text: "Already shot it? Send the footage — cutting, pacing, titles and colour." },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-white/10 bg-gradient-to-b from-panel/50 to-ink">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal>
          <p className="text-sm text-blue">Services</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(36px,5.5vw,60px)] font-extrabold">What I can make for you.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <div className="group glass h-full rounded-3xl p-7 transition hover:-translate-y-1 hover:border-blue/40">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue/15 text-blue transition group-hover:bg-blue group-hover:text-white">
                  <s.icon size={22} />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/60">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <ol className="mt-16 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-4">
            {[
              ["Brief", "We talk about the idea, the audience and where it will be posted."],
              ["Shoot", "Planned shots, good light, and enough coverage for the edit."],
              ["Edit", "Pacing, music, titles and colour — the story takes shape."],
              ["Deliver", "Final cuts in the formats you need: 9:16, 16:9 or both."],
            ].map(([t, d], i) => (
              <li key={t}>
                <p className="font-mono text-xs text-blue">00:0{i}:00</p>
                <p className="mt-2 text-lg font-semibold">{t}</p>
                <p className="mt-1 text-sm text-white/60">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Contact ───────────── */
export function Contact() {
  const [form, setForm] = useState({ name: "", type: "Brand ad", message: "" });
  const [note, setNote] = useState("");

  const socials = [
    site.email && { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    site.phone && { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${site.phone}` },
    site.instagram && { icon: Instagram, label: "Instagram", href: site.instagram },
    site.youtube && { icon: Youtube, label: "YouTube", href: site.youtube },
    site.linkedin && { icon: Linkedin, label: "LinkedIn", href: site.linkedin },
    { icon: FolderOpen, label: "Full work archive", href: site.driveFolder },
  ].filter(Boolean) as { icon: typeof Mail; label: string; href: string }[];

  const canSend = !!(site.email || site.phone);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setNote("Please add your name and a short message.");
      return;
    }
    const body = `Hi Harnoor,\n\n${form.message}\n\nProject type: ${form.type}\n— ${form.name}`;
    if (site.phone) {
      window.location.href = `https://wa.me/${site.phone}?text=${encodeURIComponent(body)}`;
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${form.type} enquiry — ${form.name}`)}&body=${encodeURIComponent(body)}`;
    }
    setNote("Opening your message app — just hit send.");
  };

  const field = "h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-base outline-none transition placeholder:text-white/30 focus:border-blue";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-blue/15 blur-[160px]" />
      <div className={`relative mx-auto grid max-w-6xl gap-12 px-5 py-24 md:py-32 ${canSend ? "lg:grid-cols-2" : ""}`}>
        <Reveal>
          <p className="text-sm text-blue">Contact</p>
          <h2 className="display mt-3 text-[clamp(40px,7vw,84px)] font-black uppercase">Let&apos;s shoot something.</h2>
          <p className="mt-5 max-w-md text-lg text-white/60">
            Ads, events, reels or an edit for footage you already have — tell me what you&apos;re planning.
          </p>
          <ul className={`mt-10 grid gap-2 ${canSend ? "" : "md:grid-cols-2"}`}>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 transition hover:border-blue/50 hover:bg-white/5">
                  <span className="flex items-center gap-3">
                    <s.icon size={18} className="text-blue" /> {s.label}
                  </span>
                  <ArrowUpRight size={18} className="text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {canSend && (
          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass space-y-4 rounded-[32px] p-6 md:p-8">
              <div>
                <label htmlFor="c-name" className="mb-2 block text-sm text-white/60">Your name</label>
                <input id="c-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div>
                <label htmlFor="c-type" className="mb-2 block text-sm text-white/60">Project type</label>
                <select id="c-type" className={field} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {services.map((s) => (
                    <option key={s.title} className="bg-panel">{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="mb-2 block text-sm text-white/60">Message</label>
                <textarea id="c-msg" rows={5} className={`${field} h-auto py-3`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Date, location, what you need…" />
              </div>
              <button className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue font-semibold text-white transition hover:bg-white hover:text-black">
                Send enquiry <Send size={16} />
              </button>
              {note && <p className="text-center text-sm text-white/60" role="status">{note}</p>}
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ───────────── Footer ───────────── */
export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. Videographer &amp; editor.</p>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}
