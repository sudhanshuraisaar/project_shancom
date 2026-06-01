import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { values } from "../data/siteData.js";

export default function About() {
  return (
    <>
      <SEO title="About" description="Learn about Shancom's mission, vision, values, culture, and product engineering approach." />
      <Section className="pt-24" eyebrow="About Shancom" title="A product engineering company for the AI era">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass rounded-lg p-8">
            <p className="text-lg leading-8 text-slate-300">Shancom partners with startups and enterprises to turn ideas into reliable web applications, mobile apps, SaaS platforms, AI automation systems, and cloud-native enterprise tools.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Mission: ship useful software with clarity.", "Vision: make advanced AI systems accessible to every business.", "Culture: curious, disciplined, transparent, outcome-led.", "Reach: remote-first delivery for global clients."].map((item) => <div key={item} className="rounded-md bg-white/5 p-4 text-sm text-slate-300">{item}</div>)}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-gradient-to-br from-cyan-300/20 via-violet-500/20 to-blue-500/20 p-8">
            <h3 className="text-2xl font-black text-white">Timeline</h3>
            {["Founded as a software services studio", "Expanded into SaaS and mobile product delivery", "Added AI automation and agent engineering", "Built reusable delivery frameworks for enterprise platforms"].map((item, i) => <div key={item} className="mt-5 border-l border-cyan-300/40 pl-4"><p className="text-xs text-cyan-200">Phase {i + 1}</p><p className="font-bold text-white">{item}</p></div>)}
          </div>
        </div>
      </Section>
      <Section eyebrow="Values" title="Why clients choose Shancom">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{values.map(({ title, text, icon: Icon }) => <Card key={title}><Icon className="text-cyan-300" /><h3 className="mt-5 text-xl font-black text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text}</p></Card>)}</div>
      </Section>
      <Section eyebrow="Team" title="Senior product minds, practical engineers, and careful operators">
        <div className="grid gap-4 md:grid-cols-3">{["Product strategists", "Full-stack engineers", "AI specialists", "Cloud architects", "UI/UX designers", "QA automation engineers"].map((role) => <div key={role} className="glass rounded-lg p-6 text-center font-bold text-white">{role}</div>)}</div>
      </Section>
      <Section eyebrow="Recognition" title="Built with a certification-ready mindset">
        <div className="grid gap-4 md:grid-cols-3">{["Security-first workflows", "Cloud deployment standards", "Accessibility and performance reviews"].map((item) => <Card key={item}><p className="text-lg font-bold text-white">{item}</p><p className="mt-3 text-sm text-slate-400">Documentation, QA, and handover practices designed for enterprise procurement.</p></Card>)}</div>
      </Section>
    </>
  );
}
