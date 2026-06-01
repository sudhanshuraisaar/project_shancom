import { motion } from "framer-motion";

export default function Section({ eyebrow, title, children, className = "" }) {
  return (
    <section className={`relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 ${className}`}>
      {(eyebrow || title) && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-9 max-w-3xl"
        >
          {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">{eyebrow}</p>}
          {title && <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>}
        </motion.div>
      )}
      {children}
    </section>
  );
}
