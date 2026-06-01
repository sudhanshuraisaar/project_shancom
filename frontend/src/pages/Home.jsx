import { useEffect, useRef } from "react";
import gsap from "gsap";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import Hero from "../components/sections/Hero.jsx";
import { portfolio, process, products, services, stats, techStack, testimonials } from "../data/siteData.js";

export default function Home() {
  const counterRef = useRef(null);
  useEffect(() => {
    if (counterRef.current) gsap.fromTo(counterRef.current.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 });
  }, []);

  return (
    <>
      <SEO title="AI Software Development Company" description="Shancom builds AI solutions, SaaS platforms, web apps, mobile apps, and enterprise software." />
      <Hero />
      <Section eyebrow="Trusted momentum" title="Built for teams shipping serious software">
        <div className="no-scrollbar overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] py-5">
          <div className="flex w-max animate-marquee gap-10 px-5 text-lg font-black text-slate-400">
            {[...["NOVA", "COREBANK", "EDULAB", "MEDIQ", "ROUTEX", "CLOUDERA"], ...["NOVA", "COREBANK", "EDULAB", "MEDIQ", "ROUTEX", "CLOUDERA"]].map((logo, i) => <span key={`${logo}-${i}`}>{logo}</span>)}
          </div>
        </div>
      </Section>
      <Section eyebrow="Services" title="Product teams, cloud systems, and AI automation under one roof">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map(({ title, desc, icon: Icon, tags }) => (
            <Card key={title}>
              <Icon className="text-cyan-300" />
              <h3 className="mt-5 text-xl font-black text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{tag}</span>)}</div>
            </Card>
          ))}
        </div>
      </Section>
      <Section eyebrow="Products" title="Reusable SaaS accelerators for faster launches">
        <div className="grid gap-4 lg:grid-cols-4">{products.map((product) => <Card key={product.name}><p className="text-sm text-cyan-300">{product.category}</p><h3 className="mt-3 text-2xl font-black text-white">{product.name}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{product.desc}</p><p className="mt-5 font-bold text-white">{product.price}</p></Card>)}</div>
      </Section>
      <Section eyebrow="Technology" title="A modern stack for secure, scalable delivery">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{techStack.map(([group, ...items]) => <Card key={group}><h3 className="text-xl font-black text-white">{group}</h3><div className="mt-5 flex flex-wrap gap-2">{items.map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm">{item}</span>)}</div></Card>)}</div>
      </Section>
      <Section eyebrow="Portfolio" title="Selected projects with measurable outcomes">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{portfolio.slice(0, 3).map((item) => <Card key={item.title}><div className="mb-5 h-36 rounded-md bg-gradient-to-br from-cyan-300/20 via-violet-500/20 to-blue-500/20" /><p className="text-sm text-cyan-300">{item.category}</p><h3 className="mt-2 text-xl font-black text-white">{item.title}</h3><p className="mt-3 text-sm text-slate-400">{item.result}</p></Card>)}</div>
      </Section>
      <Section eyebrow="Process" title="From idea to production without losing the plot">
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">{process.map((step, index) => <div key={step} className="glass rounded-lg p-5"><span className="text-sm font-black text-cyan-300">0{index + 1}</span><p className="mt-3 text-sm font-bold text-white">{step}</p></div>)}</div>
      </Section>
      <Section eyebrow="Industries" title="Industry depth for complex products">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">{["Healthcare", "FinTech", "EdTech", "Logistics", "Retail", "Enterprise"].map((item) => <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-center font-bold text-white">{item}</div>)}</div>
      </Section>
      <Section eyebrow="Metrics" title="A delivery engine built for outcomes">
        <div ref={counterRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([value, label]) => <Card key={label}><p className="text-4xl font-black text-white">{value}</p><p className="mt-2 text-sm text-slate-400">{label}</p></Card>)}</div>
      </Section>
      <Section eyebrow="Testimonials" title="What clients say after launch">
        <div className="grid gap-4 lg:grid-cols-3">{testimonials.map((item) => <Card key={item.name}><p className="text-lg leading-8 text-slate-200">“{item.quote}”</p><p className="mt-6 font-bold text-white">{item.name}</p><p className="text-sm text-slate-500">{item.role}</p></Card>)}</div>
      </Section>
      <Section eyebrow="Pricing" title="Engagement models for every stage">
        <div className="grid gap-4 lg:grid-cols-4">{["MVP Development", "Dedicated Developers", "SaaS Packages", "AI Integration"].map((plan, index) => <Card key={plan} className={index === 2 ? "border-cyan-300/40" : ""}><h3 className="text-xl font-black text-white">{plan}</h3><p className="mt-3 text-sm leading-6 text-slate-400">Discovery, design, build, deploy, and support with transparent milestones.</p><p className="mt-6 text-2xl font-black text-white">{index === 3 ? "Custom" : `$${[8, 4, 12][index]}k+`}</p></Card>)}</div>
      </Section>
      <Section eyebrow="FAQ" title="Common questions">
        <div className="grid gap-3 lg:grid-cols-2">{["Can you build MVPs quickly?", "Do you work with existing teams?", "Can you integrate AI into legacy systems?", "Do you provide maintenance?"].map((q) => <details key={q} className="glass rounded-lg p-5"><summary className="cursor-pointer font-bold text-white">{q}</summary><p className="mt-3 text-sm leading-6 text-slate-400">Yes. Shancom works in modular phases with clear architecture, delivery milestones, and support options.</p></details>)}</div>
      </Section>
    </>
  );
}
