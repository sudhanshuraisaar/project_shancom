import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks, services } from "../../data/siteData.js";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-cyan-300 font-black text-slate-950">S</span>
            <span className="text-xl font-black text-white">Shancom</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">Software development, AI automation, SaaS platforms, and enterprise product engineering for ambitious teams.</p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Twitter, Github, Mail].map((Icon) => (
              <a key={Icon.name} className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-slate-300 hover:text-white" href="mailto:hello@shancom.in">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Company</h3>
          <div className="mt-4 grid gap-2">
            {navLinks.map(([label, href]) => <Link key={href} to={href} className="text-sm text-slate-400 hover:text-white">{label}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Services</h3>
          <div className="mt-4 grid gap-2">
            {services.slice(0, 7).map((item) => <Link key={item.title} to="/services" className="text-sm text-slate-400 hover:text-white">{item.title}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Newsletter</h3>
          <p className="mt-4 text-sm leading-6 text-slate-400">Product engineering notes and AI automation ideas.</p>
          <form className="mt-4 flex gap-2">
            <input className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Email address" />
            <button className="rounded-md bg-cyan-300 px-4 text-sm font-bold text-slate-950">Join</button>
          </form>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 border-t border-white/10 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
        <span>Copyright 2026 Shancom. All rights reserved.</span>
        <span>Privacy Policy · Terms of Service</span>
      </div>
    </footer>
  );
}
