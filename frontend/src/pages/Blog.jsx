import { useMemo, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { blogPosts } from "../data/siteData.js";

export default function Blog() {
  const [query, setQuery] = useState("");
  const posts = useMemo(() => blogPosts.filter((post) => `${post.title} ${post.category}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <>
      <SEO title="Blog" description="Read Shancom articles about AI, React, Node.js, SaaS, Cloud, DevOps, LLMs, and AI agents." />
      <Section className="pt-24" eyebrow="Blog" title="Engineering notes for AI-first product teams">
        <input value={query} onChange={(e) => setQuery(e.target.value)} className="mb-8 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-4 outline-none focus:border-cyan-300" placeholder="Search AI, React, Node.js, SaaS, Cloud..." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{posts.map((post) => <Card key={post.title}><p className="text-sm text-cyan-300">{post.category}</p><h3 className="mt-3 text-xl font-black text-white">{post.title}</h3><p className="mt-3 text-sm text-slate-500">{post.date}</p><p className="mt-4 text-sm leading-6 text-slate-400">A practical guide with patterns, tradeoffs, and implementation notes for product and engineering leaders.</p><details className="mt-5"><summary className="cursor-pointer font-bold text-white">Read article</summary><p className="mt-3 text-sm leading-6 text-slate-400">Related articles and SEO metadata are wired into the blog system. Connect the API to publish dynamic articles.</p></details></Card>)}</div>
      </Section>
    </>
  );
}
