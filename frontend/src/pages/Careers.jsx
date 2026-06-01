import { useMemo, useState } from "react";
import { Upload } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import Section from "../components/ui/Section.jsx";
import SEO from "../components/ui/SEO.jsx";
import { applyForJob } from "../services/api.js";
import { internships, jobs } from "../data/siteData.js";

function ApplicationModal({ job, onClose }) {
  const [status, setStatus] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    try {
      await applyForJob(job.title, formData);
      setStatus("Application submitted. HR will review your profile.");
      event.currentTarget.reset();
    } catch {
      setStatus("Demo mode: backend unavailable, but the form is wired for upload APIs.");
    }
  };
  if (!job) return null;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/80 p-4 backdrop-blur">
      <form onSubmit={submit} className="glass max-h-[92vh] w-full max-w-2xl overflow-auto rounded-lg p-6">
        <div className="mb-5 flex items-center justify-between"><h3 className="text-2xl font-black text-white">Apply for {job.title}</h3><button type="button" onClick={onClose} className="text-slate-400">Close</button></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["name", "email", "phone", "experience", "skills", "linkedin", "github", "portfolio"].map((field) => <input key={field} name={field} required={["name", "email"].includes(field)} className="rounded-md border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-cyan-300" placeholder={field[0].toUpperCase() + field.slice(1)} />)}
        </div>
        <textarea name="coverLetter" className="mt-3 h-28 w-full rounded-md border border-white/10 bg-white/5 px-3 py-3 text-sm outline-none focus:border-cyan-300" placeholder="Cover letter" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="rounded-md border border-dashed border-white/20 bg-white/5 p-4 text-sm text-slate-300"><Upload className="mb-2 text-cyan-300" /> Resume upload<input name="resume" type="file" className="mt-2 w-full text-xs" /></label>
          <label className="rounded-md border border-dashed border-white/20 bg-white/5 p-4 text-sm text-slate-300"><Upload className="mb-2 text-cyan-300" /> Cover letter file<input name="coverLetterFile" type="file" className="mt-2 w-full text-xs" /></label>
        </div>
        <div className="mt-5 flex items-center gap-3"><Button>Submit Application</Button>{status && <p className="text-sm text-cyan-200">{status}</p>}</div>
      </form>
    </div>
  );
}

export default function Careers() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const visibleJobs = useMemo(() => jobs.filter((job) => job.title.toLowerCase().includes(query.toLowerCase()) || job.skills.join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <>
      <SEO title="Careers" description="Join Shancom. Explore jobs, internships, fresher hiring, experienced roles, campus hiring, freelance and remote opportunities." />
      <Section className="pt-24" eyebrow="Careers" title="Do serious product work with a team that cares about craft">
        <div className="grid gap-5 lg:grid-cols-3">
          {["Why Join Shancom", "Company Culture", "Employee Benefits"].map((item) => <Card key={item}><h3 className="text-xl font-black text-white">{item}</h3><p className="mt-3 text-sm leading-6 text-slate-400">Remote-friendly delivery, mentorship, meaningful client problems, modern tools, growth reviews, learning budgets, and transparent hiring.</p></Card>)}
        </div>
      </Section>
      <Section eyebrow="Open Positions" title="Find your next role">
        <input value={query} onChange={(e) => setQuery(e.target.value)} className="mb-6 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-4 outline-none focus:border-cyan-300" placeholder="Search React, AI, DevOps, QA..." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visibleJobs.map((job) => <Card key={job.title}><div className="flex items-start justify-between gap-3"><h3 className="text-xl font-black text-white">{job.title}</h3><span className="rounded-full bg-cyan-300/15 px-3 py-1 text-xs font-bold text-cyan-200">{job.mode}</span></div><p className="mt-3 text-sm text-slate-400">{job.exp} · {job.salary} · {job.location}</p><p className="mt-2 text-sm text-slate-400">{job.type}</p><div className="mt-4 flex flex-wrap gap-2">{job.skills.map((skill) => <span key={skill} className="rounded-full bg-white/5 px-3 py-1 text-xs">{skill}</span>)}</div><button onClick={() => setSelected(job)} className="mt-5 rounded-md bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950">Apply Now</button></Card>)}</div>
      </Section>
      <Section eyebrow="Hiring Tracks" title="Multiple ways to work with Shancom">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{["Internship Programs", "Fresher Hiring", "Experienced Hiring", "Campus Hiring", "Freelance Opportunities", "Remote Opportunities", "Hiring Process", "HR Contact"].map((item) => <div key={item} className="glass rounded-lg p-5"><p className="font-bold text-white">{item}</p><p className="mt-2 text-sm text-slate-400">Clear expectations, portfolio-first evaluation, technical discussion, and culture conversation.</p></div>)}</div>
      </Section>
      <Section eyebrow="Internships" title="Launch your product career">
        <div className="flex flex-wrap gap-3">{internships.map((item) => <span key={item} className="rounded-md border border-white/10 bg-white/5 px-4 py-3 font-bold text-white">{item}</span>)}</div>
      </Section>
      <Section eyebrow="Life at Shancom" title="People, learning, and shipping together">
        <div className="grid gap-4 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-56 rounded-lg border border-white/10 bg-gradient-to-br from-cyan-300/20 via-violet-500/20 to-slate-800" />)}</div>
      </Section>
      <ApplicationModal job={selected} onClose={() => setSelected(null)} />
    </>
  );
}
