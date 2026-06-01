import { useState } from "react";
import { BarChart3, Briefcase, FileText, Lock, MessageSquare, Users } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { adminLogin } from "../services/api.js";

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("shancom_admin_token"));
  const [status, setStatus] = useState("");
  const login = async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const { data } = await adminLogin(payload);
      localStorage.setItem("shancom_admin_token", data.token);
      setToken(data.token);
    } catch {
      setStatus("Demo mode: API ready. Use backend seed/admin account after configuring MongoDB.");
    }
  };
  return (
    <>
      <SEO title="Admin Dashboard" description="Secure Shancom admin dashboard for jobs, applicants, blogs, portfolio, testimonials, contacts, and analytics." />
      <Section className="pt-24" eyebrow="Admin" title="Secure operations dashboard">
        {!token ? (
          <form onSubmit={login} className="glass max-w-md rounded-lg p-6">
            <Lock className="text-cyan-300" />
            <input name="email" className="mt-5 w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 outline-none" placeholder="Admin email" />
            <input name="password" type="password" className="mt-3 w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 outline-none" placeholder="Password" />
            <div className="mt-5"><Button>Login</Button></div>
            {status && <p className="mt-4 text-sm text-cyan-200">{status}</p>}
          </form>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[[BarChart3, "Analytics"], [Briefcase, "Manage Jobs"], [Users, "Manage Applicants"], [FileText, "Manage Blogs"], [MessageSquare, "Contacts"], [Lock, "Services / Portfolio / Testimonials"]].map(([Icon, title]) => <Card key={title}><Icon className="text-cyan-300" /><h3 className="mt-4 text-xl font-black text-white">{title}</h3><p className="mt-3 text-sm text-slate-400">Connected to protected admin REST APIs with JWT authorization.</p></Card>)}</div>
        )}
      </Section>
    </>
  );
}
