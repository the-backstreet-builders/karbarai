import { DB } from "../data/mock";
import { useApp, alertCounts, daysLeft, isLow } from "../store";
import { Bar, Btn, Chip, Icon, Pill, Row } from "../ui";

const list = (s, f) => {
  const all = DB.inventory;
  if (f === "low") return all.filter((i) => isLow(s, i));
  if (f === "exp") return all.filter((i) => i.fefo);
  if (f === "dead") return all.filter((i) => i.dead);
  if (f === "top") return [...all].sort((a, b) => b.demand * (b.sell - b.buy) - a.demand * (a.sell - a.buy)).slice(0, 5);
  return all;
};

function SkuCard({ i }) {
  const { s, act, t, n, L, tk } = useApp();
  const q = s.stock[i.sku], d = daysLeft(s, i.sku), pct = Math.min(100, Math.round((q / i.max) * 100));
  const p100 = Math.round(((i.sell - i.buy) / i.sell) * 100);
  const tone = d <= 3 ? "low" : d <= 5 ? "mid" : "ok";
  const dd = n(Math.max(1, Math.round(d)));
  return (
    <article className="card flex flex-col gap-3">
      <div>
        <b className="text-[1.08rem] leading-snug">{L(i.name)}</b>
        <p className="muted">{L(i.cat)} · {t("p100", { v: n(p100) })}</p>
      </div>
      <Row>
        <span className="font-semibold">{t("stockQ", { q: n(q), u: L(i.unit) })}</span>
        {!i.dead && !i.fefo && <Pill tone={d <= 3 ? "bad" : "ok"}>{d <= 3 ? t("d.out", { d: dd }) : t("d.ok", { d: dd })}</Pill>}
      </Row>
      <Bar pct={pct} tone={tone} />
      {i.dead ? (
        <>
          <div className="callout callout-bad"><b>{t("dead.t", { d: n(i.idle), m: tk(Math.round(q * i.buy)) })}</b><br />{t("dead.tip", { m: tk(Math.round(q * i.sell * 0.9)) })}</div>
          {s.offers[i.sku]
            ? <div><Pill tone="ok" icon="Check">{t("offer.on")}</Pill></div>
            : <Btn variant="accent" block icon="Tag" onClick={() => { act.set((p) => ({ offers: { ...p.offers, [i.sku]: true } })); act.toast(t("offer.on")); }}>{t("offer.btn")}</Btn>}
        </>
      ) : i.fefo ? (
        <div className="callout callout-warn flex gap-2 items-start"><Icon name="Hourglass" size={22} className="shrink-0 mt-0.5" /><span>{t("fefo", { q: n(i.fefo.qty), d: n(i.fefo.days) })}</span></div>
      ) : null}
    </article>
  );
}

export default function Stock() {
  const { s, act, t, n, tk } = useApp();
  const f = s.filter, a = alertCounts(s), dead = DB.inventory.filter((i) => i.dead).length;
  const total = DB.workingCapital.total + DB.inventory.reduce((sum, i) => sum + (s.stock[i.sku] - i.stock) * i.buy, 0);
  const tabs = [["all", DB.inventory.length], ["low", a.low], ["exp", a.exp], ["dead", dead], ["top", ""]];
  const items = list(s, f);
  return (
    <div className="flex flex-col gap-4 anim-fade">
      <section className="card grid grid-cols-2 gap-4">
        <div><p className="muted">{t("wc.total")}</p><b className="text-[1.4rem] num block leading-tight whitespace-nowrap">{tk(total)}</b></div>
        <div><p className="muted">{t("wc.slow")}</p><b className="text-[1.4rem] num block leading-tight text-amber-deep whitespace-nowrap">{tk(DB.workingCapital.slow)}</b></div>
      </section>
      <div className="flex flex-wrap gap-2 py-0.5" role="tablist">
        {tabs.map(([k, c]) => <Chip key={k} on={f === k} role="tab" onClick={() => act.set({ filter: k })}>{t("f." + k)}{c !== "" ? ` (${n(c)})` : ""}</Chip>)}
      </div>
      {items.length ? items.map((i) => <SkuCard key={i.sku} i={i} />) : <p className="muted text-center py-8">{t("empty")}</p>}
    </div>
  );
}
