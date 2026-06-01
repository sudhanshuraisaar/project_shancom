import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Button({ children, to, variant = "primary", icon: Icon = ArrowRight, className = "", ...props }) {
  const styles =
    variant === "secondary"
      ? "border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
      : "bg-cyan-300 text-slate-950 hover:bg-cyan-200";
  const content = (
    <span className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition ${styles} ${className}`}>
      {children}
      {Icon ? <Icon size={17} /> : null}
    </span>
  );
  return to ? <Link to={to}>{content}</Link> : <button {...props}>{content}</button>;
}
