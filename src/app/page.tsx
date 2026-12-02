"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight, PencilRuler, Box, Receipt, Layers, Columns3, Grid3x3, BrickWall, Paintbrush, FlaskConical,
  Hammer, ShieldCheck, MousePointerClick, CheckCircle2,
} from "lucide-react";
import { STAGES } from "@/components/home/BuildingAssembly3D";

const BuildingAssembly3D = dynamic(() => import("@/components/home/BuildingAssembly3D"), {
  ssr: false,
  loading: () => <div className="w-full h-full grid place-items-center text-slate-500 text-sm">Loading 3D…</div>,
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const STEPS = [
  {
    n: "01",
    icon: PencilRuler,
    title: "Draw your plan in 2D",
    text: "Enter the length, width, floor height and number of floors. Draw walls, doors and windows; the columns, beams and slabs are placed for you.",
    points: ["Auto perimeter or free drawing", "Columns placed at the corners and along walls", "Add floors in one click"],
  },
  {
    n: "02",
    icon: Box,
    title: "See it in 3D",
    text: "Your plan becomes a 3D building: footings, columns, beams, slabs, brick walls and plaster, from the foundation to the roof.",
    points: ["Concrete, X-ray and reinforcement views", "Plaster on or off with one switch", "Click any column, beam or slab for its details"],
  },
  {
    n: "03",
    icon: Receipt,
    title: "Get materials and budget",
    text: "A simple list of what to buy, how much, what it costs and where each material goes, ready to share or print.",
    points: ["8 materials with quantities and cost", "Where each one is used", "How the concrete is mixed, place by place"],
  },
];

const FEATURES = [
  { icon: Layers, title: "Foundation", text: "Isolated, combined, strip, raft or pile, chosen automatically from the loads and the soil. P.C.C., footing, pedestal and plinth filling." },
  { icon: Columns3, title: "Columns & beams", text: "Sized and reinforced from the loads of every floor, following IS 456. Bars, ties and cover shown in 3D." },
  { icon: Grid3x3, title: "Slabs", text: "One-way or two-way slabs with thickness and reinforcement for each floor and the roof." },
  { icon: BrickWall, title: "Walls", text: "Brick count from your wall lengths, with doors and windows deducted and the brick size you choose." },
  { icon: Paintbrush, title: "Plaster", text: "Inside, outside, columns, beams and ceiling, with the thickness and mix you set." },
  { icon: FlaskConical, title: "Mixing", text: "Concrete by volume (bags and boxes) or by weight, P.C.C. 1:4:8, mortar ratio. Cement, sand, jalli and water follow." },
];

const MATERIALS = [
  { name: "Cement", unit: "bags", icon: "🧱" },
  { name: "TMT steel", unit: "kg", icon: "🔩" },
  { name: "Sand", unit: "cft", icon: "⏳" },
  { name: "Jalli", unit: "cft", icon: "🪨" },
  { name: "Water", unit: "litres", icon: "💧" },
  { name: "Binding wire", unit: "kg", icon: "🧵" },
  { name: "Cover blocks", unit: "nos", icon: "⬛" },
  { name: "Bricks", unit: "nos", icon: "🟥" },
];

export default function Home() {
  const [stage, setStage] = useState(0);

  return (
    <div className="bg-[#0b1120] text-white">
      {/* ------------------------------------------------ HERO */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.18),transparent_55%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-bold text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
              2D plan → 3D building → materials & cost
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
              Plan it in 2D.<br />
              See it in 3D.<br />
              <span className="text-orange-500">Know every bag and rupee.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              BuildOne turns a simple house plan into a 3D building and a complete list of materials: cement, steel, sand, jalli,
              bricks and more, with the cost of each and where it is used.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/calculator" className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-500 px-6 py-3.5 font-bold shadow-[0_8px_30px_rgba(234,88,12,0.35)] transition-colors">
                Start your estimate <ArrowRight className="h-5 w-5" />
              </Link>
              <a href="#how" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3.5 font-bold transition-colors">
                See how it works
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
              {["Foundation to roof", "IS 456 based design", "8-material budget"].map(t => (
                <span key={t} className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" />{t}</span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="relative h-[360px] sm:h-[440px] lg:h-[520px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <BuildingAssembly3D onStage={setStage} />
            {/* build stage */}
            <div className="absolute left-4 top-4 rounded-xl bg-slate-950/80 backdrop-blur px-3 py-2 border border-white/10">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Building</div>
              <div className="text-sm font-bold text-orange-300" aria-live="polite">{STAGES[stage].label}</div>
            </div>
            <div className="absolute left-4 right-4 bottom-4 flex gap-1.5">
              {STAGES.map((s, i) => (
                <div key={s.key} className="flex-1">
                  <div className={`h-1.5 rounded-full transition-colors ${i <= stage ? "bg-orange-500" : "bg-white/15"}`} />
                  <div className={`mt-1 hidden sm:block text-[10px] truncate ${i === stage ? "text-white" : "text-slate-500"}`}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="absolute right-4 top-4 hidden sm:flex items-center gap-1.5 rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-[11px] text-slate-300 border border-white/10">
              <MousePointerClick className="h-3.5 w-3.5" /> Drag to rotate
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------ HOW IT WORKS */}
      <section id="how" className="scroll-mt-24 bg-slate-50 text-slate-900 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold text-orange-600 uppercase tracking-wider">How it works</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">Three steps, one page each</h2>
            <p className="mt-3 text-slate-600">No drawings or engineering software needed. Fill in your house size, and the rest is worked out for you.</p>
          </motion.div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <motion.div key={s.n} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-xl bg-orange-50 text-orange-600 grid place-items-center"><s.icon className="h-6 w-6" /></div>
                  <span className="text-5xl font-black text-slate-100">{s.n}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.text}</p>
                <ul className="mt-4 space-y-2">
                  {s.points.map(p => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />{p}</li>
                  ))}
                </ul>
                {i < STEPS.length - 1 && <ArrowRight className="hidden md:block absolute -right-5 top-1/2 h-6 w-6 text-slate-300" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ WHAT IT WORKS OUT */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="text-sm font-bold text-orange-400 uppercase tracking-wider">What it works out</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">Every part of the house, from the ground up</h2>
            <p className="mt-3 text-slate-400">The structure is designed from the loads of your building and the soil, so the quantities follow the real sizes, not a rule of thumb.</p>
          </motion.div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-orange-500/40 hover:bg-white/[0.05] transition-colors">
                <f.icon className="h-6 w-6 text-orange-400" />
                <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ MATERIALS */}
      <section className="bg-slate-50 text-slate-900 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <p className="text-sm font-bold text-orange-600 uppercase tracking-wider">Products & budget</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">Know exactly what to buy</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              One clear list for the whole building. Tap any material to see where it goes: footings, columns, beams, slabs, walls or plaster.
              Enter your local rates and the budget updates.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Quantity and cost for each material, and the total",
                "How the concrete is mixed for each part (bags, sand and jalli per m³)",
                "Shuttering area, plywood sheets and props for one floor",
                "Every assumption shown, so nothing is hidden",
              ].map(t => <li key={t} className="flex items-start gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />{t}</li>)}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="font-bold">Materials for your house</div>
              <span className="text-[11px] font-semibold text-slate-400">sample layout</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {MATERIALS.map(m => (
                <div key={m.name} className="p-4 border-b border-r border-slate-100 text-center">
                  <div className="text-2xl">{m.icon}</div>
                  <div className="mt-1.5 text-sm font-bold">{m.name}</div>
                  <div className="text-[11px] text-slate-500">in {m.unit}</div>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 bg-orange-50 flex items-center justify-between">
              <span className="text-sm font-semibold text-orange-900">Total materials budget</span>
              <span className="text-sm font-black text-orange-700">calculated for your plan</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------ CTA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 to-orange-700 p-10 sm:p-14 text-center">
            <Hammer className="absolute -right-6 -bottom-6 h-40 w-40 text-white/10" />
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Ready to plan your house?</h2>
            <p className="mt-3 text-orange-100 max-w-xl mx-auto">Start with the size of your plot. You will see your building in 3D and its material list in a few minutes.</p>
            <Link href="/calculator" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white text-orange-700 hover:bg-orange-50 px-7 py-3.5 font-bold transition-colors">
              Start your estimate <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
          <p className="mt-8 flex items-start justify-center gap-2 text-center text-xs text-slate-500 max-w-2xl mx-auto">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
            Estimates are for planning and budgeting. Before construction, have the structural design checked and signed by a licensed structural engineer.
          </p>
        </div>
      </section>
    </div>
  );
}
