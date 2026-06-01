import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { services } from "../data/siteData.js";

export default function Services() {
  return (
    <>
      <SEO title="Services" description="Software development, AI/ML, SaaS, cloud, DevOps, UI/UX, APIs, cybersecurity, and enterprise software services." />
      <Section className="pt-24" eyebrow="Services" title="End-to-end software delivery for ambitious companies">
        <div className="grid gap-5">
          {services.map(({ title, desc, icon: Icon, tags }) => (
            <Card key={title} className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr_1fr] lg:items-center">
              <div><Icon className="text-cyan-300" /><h3 className="mt-4 text-2xl font-black text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p></div>
              <div className="grid gap-2 sm:grid-cols-2">{["Discovery and architecture", "Prototype and design system", "Agile implementation", "QA, launch, and support"].map((item) => <span key={item} className="rounded-md bg-white/5 px-3 py-3 text-sm text-slate-300">{item}</span>)}</div>
              <div><p className="mb-3 text-sm font-bold text-white">Technologies</p><div className="mb-5 flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs">{tag}</span>)}</div><Button to="/contact">Discuss Service</Button></div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
