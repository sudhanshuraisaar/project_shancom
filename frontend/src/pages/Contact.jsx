import { useState } from "react";
import { CalendarDays, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { createContact } from "../services/api.js";

export default function Contact() {
  const [status, setStatus] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    try {
      await createContact(payload);
      setStatus("Message sent. Shancom will reply soon.");
      event.currentTarget.reset();
    } catch {
      setStatus("Demo mode: contact API is ready, but the backend is not running.");
    }
  };
  return (
    <>
      <SEO title="Contact" description="Contact Shancom for software development, AI automation, SaaS platforms, cloud systems, and enterprise applications." />
      <Section className="pt-24" eyebrow="Contact" title="Tell us what you want to build">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <form onSubmit={submit} className="glass rounded-lg p-6">
            <div className="grid gap-3 sm:grid-cols-2">{["name", "email", "company", "budget"].map((field) => <input key={field} name={field} required={["name", "email"].includes(field)} className="rounded-md border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-cyan-300" placeholder={field[0].toUpperCase() + field.slice(1)} />)}</div>
            <textarea name="message" required className="mt-3 h-36 w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Project details" />
            <div className="mt-5 flex items-center gap-3"><Button>Send Message</Button>{status && <p className="text-sm text-cyan-200">{status}</p>}</div>
          </form>
          <div className="grid gap-4">
            {[[Mail, "hello@shancom.in"], [Phone, "WhatsApp integration ready"], [CalendarDays, "Calendly booking placeholder"], [MapPin, "Office location map placeholder"], [MessageCircle, "Live chat UI active"]].map(([Icon, text]) => <Card key={text}><div className="flex items-center gap-3"><Icon className="text-cyan-300" /><span className="font-bold text-white">{text}</span></div></Card>)}
          </div>
        </div>
      </Section>
    </>
  );
}
