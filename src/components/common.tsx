import { useEffect, useRef, useState, type ComponentType } from "react";
import { motion, animate, useInView } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Image,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  UsersRound,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { SITE } from "../data";

/** Premium display serif used for every title across the site. */
export const DISPLAY = { fontFamily: "'Fraunces', serif" } as const;

/** Gradient title treatment for dark / photo backgrounds. */
export const HERO_TEXT_DARK =
  "bg-gradient-to-b from-white via-[#e9f1ff] to-[#a9c8f6] bg-clip-text text-transparent";

/** Gradient title treatment for light backgrounds. */
export const HERO_TEXT_LIGHT =
  "bg-gradient-to-b from-[#16255c] via-[#1f4fa8] to-[#5b93e0] bg-clip-text text-transparent";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="text-center max-w-2xl mx-auto mb-16"
    >
      <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1f4fa8]/10 text-[#1f4fa8] border border-[#1f4fa8]/20">
        OrvixMedia
      </span>
      <h2
        className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 ${HERO_TEXT_LIGHT}`}
        style={DISPLAY}
      >
        {title}
      </h2>
      {subtitle && <p className="text-slate-600 dark:text-slate-400 text-lg">{subtitle}</p>}
    </motion.div>
  );
}

export function ServiceCard({ service }: { service: any }) {
  const icons: Record<string, ComponentType<{ className?: string }>> = {
    "social-media-marketing": Megaphone,
    "social-media-management": UsersRound,
    branding: Palette,
    ppc: MousePointerClick,
    "graphic-design": Image,
    "website-development": MonitorSmartphone,
  };
  const Icon = icons[service.key] ?? Megaphone;

  return (
    <a
      href={`/${service.key}`}
      className="group block p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1f4fa8]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-10 h-10 rounded-xl bg-[#1f4fa8]/10 flex items-center justify-center mb-4 group-hover:bg-[#1f4fa8] transition-colors">
        <Icon className="w-5 h-5 text-[#1f4fa8] group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{service.subtitle}</p>
      <div className="flex items-center gap-1 text-[#1f4fa8] text-xs font-semibold">
        Learn more <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
      </div>
    </a>
  );
}

export function StatCounter({
  label,
  value,
  compact = false,
  valueClassName = "",
  labelClassName = "",
}: {
  label: string;
  value: string;
  compact?: boolean;
  valueClassName?: string;
  labelClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [seen, target]);

  return (
    <div ref={ref} className={compact ? "flex items-baseline justify-between gap-4" : "text-center"}>
      <div
        className={valueClassName || "text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"}
        style={DISPLAY}
      >
        {n}
        {suffix}
      </div>
      <p
        className={
          labelClassName ||
          "text-sm text-slate-600 dark:text-slate-400 mt-1 uppercase tracking-wider"
        }
      >
        {label}
      </p>
    </div>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-slate-900 dark:text-white font-medium">{item.q}</span>
              <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-90" : ""}`} />
            </button>
            {isOpen && <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function CTA({
  title,
  subtitle,
  buttonText,
  buttonHref,
  onNavigate,
}: {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <section className="py-20 border-t border-slate-200 dark:border-slate-800">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <h2
          className={`text-3xl md:text-4xl font-bold tracking-tight mb-4 ${HERO_TEXT_LIGHT}`}
          style={DISPLAY}
        >
          {title}
        </h2>
        {subtitle && <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">{subtitle}</p>}
        <a
          href={buttonHref}
          onClick={(event) => {
            if (
              !buttonHref.startsWith("/") ||
              event.button !== 0 ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            ) {
              return;
            }
            event.preventDefault();
            onNavigate(buttonHref);
          }}
          className="inline-block bg-[#1f4fa8] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1b2a6b] transition-colors"
        >
          {buttonText}
        </a>
      </motion.div>
    </section>
  );
}

export function SocialLinks({ desktop = false }: { desktop?: boolean }) {
  const items = [
    { href: SITE.facebook, label: "Facebook", Icon: FaFacebookF },
    { href: SITE.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    { href: SITE.instagram, label: "Instagram", Icon: FaInstagram },
  ];
  return (
    <div className={`flex flex-col gap-3 ${desktop ? "hidden md:flex" : "flex"}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-[#1f4fa8] transition-colors"
          aria-label={label}
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
}
