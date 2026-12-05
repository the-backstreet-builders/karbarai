import { useMemo } from "react";
import { DB } from "../data/mock";
import { useApp, basket, daysLeft, hikeOf, inv } from "../store";
import { Btn, Chip, Icon, Pill, Row } from "../ui";

const r1 = (v) => Math.round(v * 10) / 10;

function Why({ c }) {
  const { s, t, n, L, tk } = useApp();
  const i = inv(c.sku);
  const row = (icon, color, text) => (
    <div className="flex gap-2.5 items-start text-[.94rem] leading-snug"><Icon name={icon} size={21} className={`shrink-0 mt-0.5 ${color}`} /><span>{text}</span></div>
  );
  return c.reasons.map((r, k) => (
    <div key={k}>
      {r.k === "urgent" ? row("Clock", "text-rose", t("why.urgent", { d: n(Math.max(1, r1(daysLeft(s, c.sku)))), r: n(i.demand), u: L(i.unit) }))
        : r.k === "hike" ? row("TrendingUp", "text-amber-deep", t("why.hike", { p: n(r.pct), m: tk(r.extra) }))
        : r.k === "cap" ? row("ShieldCheck", "text-brand", t("why.cap", { s: n(r.shelf), u: n(r.units) }))
        : r.k === "profit" ? row("Star", "text-amber-deep", t("why.profit", { m: tk(r.top) }))
        : row("CalendarDays", "text-stone", t("why.season", { p: n(r.pct) }))}
    </div>
  ));
}

export default function Restock() {
  const { s, act, t, n, L, tk } = useApp();
  const q = useMemo(() => basket(s), [s.budget, s.season, s.adj, s.excl]); // eslint-disable-line
  let cost = 0, profit = 0, saved = 0, cnt = 0;
  DB.restock.forEach((c) => { const u = q[c.sku] || 0; if (!u) return; cnt++; cost += u * c.cost; profit += u * (c.profit + hikeOf(c)); saved += c.saved; });
  const left = s.budget - cost, season = DB.seasons[s.season];
  const pct = ((s.budget - 2000) / 10000) * 100;
  const setBudget = (v) => act.set({ budget: v, adj: {}, excl: {} });

  return (
    <div className="flex flex-col gap-4 anim-fade">
      <section className="card flex flex-col gap-3">
        <h2 className="font-extrabold text-lg">{t("r.title")}</h2>
        <p className="text-[2.45rem] font-extrabold num leading-tight text-brand-deep">{tk(s.budget)}</p>
        <input type="range" className="slider" min="2000" max="12000" step="500" value={s.budget} style={{ "--p": `${pct}%` }}
          onChange={(e) => setBudget(+e.target.value)} aria-label={t("r.title")} />
        <div className="grid grid-cols-2 gap-2.5">
          {[3000, 5000, 8000, 12000].map((v) => (
            <button key={v} type="button" aria-pressed={s.budget === v} onClick={() => setBudget(v)}
              className={`min-h-[50px] px-4 rounded-full font-bold num text-[1rem] border-2 transition-colors whitespace-nowrap ${s.budget === v ? "bg-brand text-white border-brand shadow-soft" : "bg-white border-line text-stone"}`}>{tk(v)}</button>
          ))}
        </div>
      </section>

      <section className="card flex flex-col gap-2.5">
        <Row><span>{t("r.items")}</span><b className="num text-lg">{n(cnt)}</b></Row>
        <Row><span>{t("r.cost")}</span><b className="num text-lg">{tk(cost)}</b></Row>
        <Row><span>{t("r.profit")}</span><b className="num text-lg text-brand">+{tk(profit)} <span className="muted font-normal">({n(cost ? r1((profit / cost) * 100) : 0)}%)</span></b></Row>
        <Row><span>{t("r.saved")}</span><b className="num text-lg">{tk(saved)}</b></Row>
        <Row><span>{t("r.left")}</span><b className={`num text-lg ${left < 0 ? "text-rose" : ""}`}>{tk(left)}</b></Row>
      </section>

      {DB.restock.map((c) => {
        const u = q[c.sku] || 0, on = !s.excl[c.sku];
        const step = (d) => act.set((p) => ({ adj: { ...p.adj, [c.sku]: Math.max(0, Math.min(c.maxUnits, (basket(p)[c.sku] || 0) + d)) }, excl: { ...p.excl, [c.sku]: false } }));
        return (
          <article key={c.sku} className={`card flex flex-col gap-3 transition-opacity ${u ? "" : "opacity-65"}`}>
            <div className="flex items-start gap-3">
              <button type="button" role="checkbox" aria-checked={on} aria-label={L(c.pack)} onClick={() => act.set((p) => ({ excl: { ...p.excl, [c.sku]: on } }))}
                className={`w-9 h-9 mt-0.5 rounded-full border-2 grid place-items-center shrink-0 transition-colors ${on ? "bg-brand border-brand text-white" : "bg-white border-line"}`}>
                {on && <Icon name="Check" size={22} strokeWidth={3.2} />}
              </button>
              <b className="text-[1.05rem] leading-snug flex-1">{L(c.pack)}</b>
            </div>
            <Row>
              <div className="inline-flex items-center gap-2.5">
                <button type="button" onClick={() => step(-1)} disabled={u <= 0} aria-label="কমান" className="w-12 h-12 rounded-full bg-brand-soft text-brand-deep grid place-items-center active:scale-95 disabled:opacity-40"><Icon name="Minus" size={24} strokeWidth={3} /></button>
                <b className="num min-w-[4.8rem] text-center text-lg">{n(u)} {L(c.unit)}</b>
                <button type="button" onClick={() => step(1)} disabled={u >= c.maxUnits} aria-label="বাড়ান" className="w-12 h-12 rounded-full bg-brand-soft text-brand-deep grid place-items-center active:scale-95 disabled:opacity-40"><Icon name="Plus" size={24} strokeWidth={3} /></button>
              </div>
              <div className="text-right">
                <b className="num text-lg block whitespace-nowrap">{tk(u * c.cost)}</b>
                <Pill tone="ok">{t("plus", { m: tk(u * (c.profit + hikeOf(c))) })}</Pill>
              </div>
            </Row>
            <Why c={c} />
          </article>
        );
      })}

      <section className="card flex flex-col gap-3">
        <h3 className="font-extrabold">{t("r.season")}</h3>
        <div className="flex flex-wrap gap-2">
          {["normal", "ramadan", "monsoon"].map((k) => <Chip key={k} on={s.season === k} onClick={() => act.set({ season: k, adj: {}, excl: {} })}>{t("s." + k)}</Chip>)}
        </div>
        <b>{L(season.title)}</b>
        <p className="muted leading-snug">{L(season.summary)}</p>
        {season.items.map((it, k) => <Row key={k}><span>{L(it.name)}</span><Pill tone="warn"><span className="num">{t("s.lift", { p: n(it.lift) })}</span></Pill></Row>)}
      </section>

      <div className="sticky -bottom-8 -mx-5 px-5 pt-3 pb-4 bg-canvas border-t border-line shadow-[0_-10px_24px_-10px_rgba(19,32,26,0.12)]">
        <Btn variant="accent" block icon="MessageCircle" onClick={() => { if (!cnt) return act.toast(t("none")); act.openSheet({ kind: "order" }); }}>{t("o.btn")}</Btn>
      </div>
    </div>
  );
}
