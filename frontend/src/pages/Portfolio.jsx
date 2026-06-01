import { useState } from "react";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { portfolio } from "../data/siteData.js";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(portfolio.map((item) => item.category))];
  const visible = filter === "All" ? portfolio : portfolio.filter((item) => item.category === filter);
  return (
    <>
      <SEO title="Portfolio" description="Explore Shancom software, AI, SaaS, enterprise, healthcare, fintech, and logistics project case studies." />
      <Section className="pt-24" eyebrow="Portfolio" title="Projects designed for business impact">
        <div className="mb-8 flex flex-wrap gap-2">{categories.map((cat) => <button key={cat} onClick={() => setFilter(cat)} className={`rounded-md px-4 py-2 text-sm font-bold ${filter === cat ? "bg-cyan-300 text-slate-950" : "bg-white/5 text-slate-200"}`}>{cat}</button>)}</div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visible.map((item) => <Card key={item.title}><div className="h-44 rounded-md bg-gradient-to-br from-slate-700 via-cyan-400/20 to-violet-500/20" /><p className="mt-5 text-sm text-cyan-300">{item.category}</p><h3 className="mt-2 text-xl font-black text-white">{item.title}</h3><p className="mt-3 text-sm text-slate-400">{item.result}</p><div className="mt-4 flex flex-wrap gap-2">{item.stack.map((tech) => <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs">{tech}</span>)}</div><details className="mt-5"><summary className="cursor-pointer font-bold text-white">Case study</summary><p className="mt-3 text-sm leading-6 text-slate-400">Problem: fragmented workflow. Solution: scalable product platform. Result: measurable operational lift and faster decision-making.</p></details></Card>)}</div>
      </Section>
    </>
  );
}
