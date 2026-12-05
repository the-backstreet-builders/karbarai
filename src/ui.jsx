import { useEffect, useRef } from "react";
import * as Icons from "./icons";
import { useApp } from "./store";

export const Icon = ({ name, size = 24, className = "", strokeWidth = 2.2 }) => {
  const C = Icons[name] || Icons.Circle;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
};

/* Inline logo mark, redrawn from the team's logo: sound bars rising into a K-arrow with a star. */
export const Logo = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="কারবার এআই" className="shrink-0">
    <rect width="64" height="64" rx="20" fill="#0F6B54" />
    <g fill="#34C58E"><rect x="9" y="31" width="3" height="6" rx="1.5" /><rect x="14" y="27" width="3" height="14" rx="1.5" /><rect x="19" y="23" width="3" height="22" rx="1.5" /><rect x="24" y="19" width="3" height="30" rx="1.5" /></g>
    <rect x="29" y="26" width="3" height="16" rx="1.5" fill="#fff" />
    <rect x="34" y="13" width="4" height="37" rx="2" fill="#34C58E" />
    <path d="M38 42 L52 27" stroke="#34C58E" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M45 24 L55 22 L53 33 Z" fill="#34C58E" />
    <rect x="34" y="43" width="5" height="8" rx="1.5" fill="#F2A91F" />
    <path d="M41 43 L53 51" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M54 5 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#F2A91F" />
  </svg>
);

const PILL_MAP = {
  ok: "pill pill-ok",
  warn: "pill pill-warn",
  bad: "pill pill-bad",
  info: "pill pill-info"
};

export const Pill = ({ tone = "ok", icon, children }) => (
  <span className={PILL_MAP[tone] || PILL_MAP.ok}>{icon && <Icon name={icon} size={16} />}{children}</span>
);

const BTN_MAP = {
  primary: "btn btn-primary",
  accent: "btn btn-accent",
  soft: "btn btn-soft",
  ghost: "btn btn-ghost"
};

export const Btn = ({ variant = "primary", block, sm, icon, children, className = "", ...p }) => (
  <button type="button" className={`${BTN_MAP[variant] || BTN_MAP.primary} ${block ? "btn-block" : ""} ${sm ? "btn-sm" : ""} ${className}`} {...p}>
    {icon && <Icon name={icon} size={sm ? 19 : 23} className="shrink-0" />}{children}
  </button>
);

export const Chip = ({ on, children, ...p }) => (
  <button type="button" className="chip" aria-pressed={!!on} {...p}>{children}</button>
);

export const Bar = ({ pct, tone = "ok" }) => {
  const c = tone === "low" ? "bg-rose" : tone === "mid" ? "bg-amber" : "bg-brand";
  return (
    <div className="h-3.5 rounded-full bg-[#E9EEEA] overflow-hidden" role="img" aria-label={`${pct}%`}>
      <div className={`h-full rounded-full ${c} transition-[width] duration-300`} style={{ width: `${pct}%` }} />
    </div>
  );
};

export const Switch = ({ on, onChange, label }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onChange}
    className={`relative w-[72px] h-[40px] shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-brand" : "bg-[#CBD3CD]"}`}>
    <span className={`absolute top-[4px] left-[4px] w-[32px] h-[32px] rounded-full bg-white shadow transition-transform duration-200 ${on ? "translate-x-[32px]" : ""}`} />
  </button>
);

/* Big round - / + stepper. Digits are always Bangla (no number inputs). */
export const Stepper = ({ value, unit, onMinus, onPlus, min = 0, max = 999 }) => {
  const { n } = useApp();
  const b = "w-14 h-14 rounded-full bg-brand-soft text-brand-deep grid place-items-center active:scale-95 transition-transform disabled:opacity-40";
  return (
    <div className="inline-flex items-center gap-3">
      <button type="button" className={b} onClick={onMinus} disabled={value <= min} aria-label="কমান"><Icons.Minus size={26} strokeWidth={3} /></button>
      <span className="min-w-[4.5rem] text-center font-extrabold text-xl num">{n(value)}{unit ? <span className="block text-xs font-medium text-stone -mt-1">{unit}</span> : null}</span>
      <button type="button" className={b} onClick={onPlus} disabled={value >= max} aria-label="বাড়ান"><Icons.Plus size={26} strokeWidth={3} /></button>
    </div>
  );
};

/* Bottom sheet confined to the phone frame. */
export function Sheet({ title, onClose, children }) {
  const { t } = useApp();
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.focus?.({ preventScroll: true });
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); prev?.focus?.({ preventScroll: true }); };
  }, [onClose]);
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 sheet-backdrop anim-fade" onClick={onClose} />
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title}
        className="relative bg-canvas rounded-t-sheet max-h-[92%] flex flex-col anim-sheet outline-none shadow-lift border-t border-white">
        <div className="pt-3 px-6 pb-2 flex items-center gap-3 shrink-0">
          <span className="absolute left-1/2 -translate-x-1/2 top-2.5 w-12 h-1.5 rounded-full bg-line" />
          <h2 className="h-title flex-1 mt-2">{title}</h2>
          <button type="button" onClick={onClose} aria-label={t("close")} className="mt-2 w-12 h-12 rounded-full bg-white border border-line grid place-items-center active:scale-95 shrink-0"><Icons.X size={24} /></button>
        </div>
        <div className="overflow-y-auto clean-scroll px-6 pb-8 pt-2 flex flex-col gap-3.5">{children}</div>
      </div>
    </div>
  );
}

export const PageShell = ({ title, onBack, children }) => {
  const { t } = useApp();
  return (
    <div className="absolute inset-0 z-30 bg-canvas flex flex-col anim-rise">
      <header className="px-5 pt-4 pb-3 flex items-center gap-3 border-b border-line bg-canvas shrink-0">
        <button type="button" onClick={onBack} aria-label={t("back")} className="w-12 h-12 rounded-full bg-white border border-line shadow-soft grid place-items-center text-brand-deep active:scale-95 shrink-0">
          <Icons.ArrowLeft size={24} />
        </button>
        <h1 className="h-title text-[1.28rem] py-0.5 flex-1 min-w-0">{title}</h1>
      </header>
      <div className="flex-1 min-h-0 overflow-y-auto clean-scroll px-5 pt-4 pb-16 flex flex-col gap-4">
        {children}
      </div>
    </div>
  );
};

export const Row = ({ children, className = "" }) => <div className={`flex items-center justify-between gap-3 ${className}`}>{children}</div>;
