import { motion } from "framer-motion";
import { Cpu, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import Button from "../ui/Button.jsx";

export default function Hero() {
  return (
    <section className="mesh relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">
            <Sparkles size={16} /> AI-powered software engineering partner
          </div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Build enterprise software that feels <span className="text-gradient">impossibly sharp.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Shancom designs and develops AI solutions, SaaS platforms, mobile apps, cloud systems, and enterprise products for teams that need speed, polish, and reliability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Start a Project</Button>
            <Button to="/portfolio" variant="secondary">View Work</Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="relative">
          <div className="glass rounded-lg p-4 shadow-glow">
            <div className="rounded-md border border-white/10 bg-slate-950 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div><p className="text-sm font-bold text-white">AI Delivery Command</p><p className="text-xs text-slate-500">Live project intelligence</p></div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">On track</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {["Velocity", "Quality", "Automation"].map((item, index) => (
                  <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs text-slate-500">{item}</p>
                    <p className="mt-2 text-2xl font-black text-white">{[92, 98, 74][index]}%</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-3">
                {["MVP sprint", "Cloud deployment", "AI workflow", "Security review"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3 rounded-md bg-white/[0.04] p-3">
                    <span className="h-2 rounded-full bg-cyan-300" style={{ width: `${50 + index * 12}%` }} />
                    <span className="w-32 shrink-0 text-xs font-semibold text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {[Cpu, Layers3, ShieldCheck].map((Icon, index) => (
            <div key={Icon.name} className={`absolute hidden h-14 w-14 place-items-center rounded-lg border border-white/10 bg-white/10 text-cyan-200 backdrop-blur md:grid ${index === 0 ? "-left-4 top-8" : index === 1 ? "right-2 top-1/2" : "bottom-8 left-10"} animate-float`}>
              <Icon size={24} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
