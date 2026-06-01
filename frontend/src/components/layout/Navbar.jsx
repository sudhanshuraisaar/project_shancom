import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinks, services } from "../../data/siteData.js";
import { useUiStore } from "../../store/useUiStore.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const { darkMode, toggleDarkMode } = useUiStore();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-lg px-4 py-3">
        <Link to="/" className="flex items-center gap-3" aria-label="Shancom home">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-cyan-300 font-black text-slate-950">S</span>
          <span className="text-lg font-black text-white">Shancom</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map(([label, href]) => (
            <div key={href} onMouseEnter={() => label === "Services" && setMega(true)} onMouseLeave={() => setMega(false)}>
              <NavLink className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-semibold transition ${isActive ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`} to={href}>
                {label}
              </NavLink>
              {label === "Services" && mega && (
                <div className="absolute left-1/2 top-16 grid w-[760px] -translate-x-1/2 grid-cols-3 gap-3 rounded-lg border border-white/10 bg-slate-950/95 p-4 shadow-glow backdrop-blur">
                  {services.slice(0, 9).map((service) => (
                    <Link key={service.title} to="/services" className="rounded-md p-3 hover:bg-white/10">
                      <p className="font-bold text-white">{service.title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">{service.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-slate-200" onClick={toggleDarkMode} aria-label="Toggle dark mode">
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/5 text-slate-200 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 grid max-w-7xl gap-1 rounded-lg p-3 lg:hidden">
          {navLinks.map(([label, href]) => (
            <NavLink key={href} to={href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10">
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
