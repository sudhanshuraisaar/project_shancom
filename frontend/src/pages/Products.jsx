import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { products } from "../data/siteData.js";

export default function Products() {
  return (
    <>
      <SEO title="Products" description="Explore Shancom SaaS accelerators, AI platforms, ERP, CRM, and productized software systems." />
      <Section className="pt-24" eyebrow="Products" title="SaaS products and enterprise accelerators">
        <div className="grid gap-5 lg:grid-cols-2">{products.map((product) => <Card key={product.name}><div className="h-52 rounded-md bg-gradient-to-br from-cyan-300/20 via-blue-500/20 to-violet-500/20" /><p className="mt-6 text-sm font-bold text-cyan-300">{product.category}</p><h3 className="mt-2 text-3xl font-black text-white">{product.name}</h3><p className="mt-3 text-slate-400">{product.desc}</p><div className="mt-5 grid gap-2 sm:grid-cols-3">{["AI insights", "Role access", "Analytics"].map((feature) => <span key={feature} className="rounded-md bg-white/5 px-3 py-2 text-sm">{feature}</span>)}</div><div className="mt-6 flex flex-wrap items-center gap-4"><span className="text-xl font-black text-white">{product.price}</span><Button to="/contact">Book Demo</Button><Button to="/contact" variant="secondary">Compare</Button></div></Card>)}</div>
      </Section>
    </>
  );
}
