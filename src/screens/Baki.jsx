import { DB } from "../data/mock";
import { useApp } from "../store";
import { Btn, Icon, Pill, Row } from "../ui";

const order = { high: 0, medium: 1, low: 2 };

export default function Baki() {
  const { s, act, t, n, L, tk } = useApp();
  const l = DB.baki.filter((c) => s.baki[c.id] > 0).sort((a, b) => order[a.risk] - order[b.risk] || b.days - a.days);
  const tot = l.reduce((sum, c) => sum + s.baki[c.id], 0);
  const old = l.filter((c) => c.days > 30), oldSum = old.reduce((sum, c) => sum + s.baki[c.id], 0);
  return (
    <div className="flex flex-col gap-4 anim-fade">
      <section className="card flex flex-col gap-3">
        <p className="muted">{t("bk.owed")} · {t("bk.cust", { n: n(l.length) })}</p>
        <p className="text-[2.45rem] font-extrabold num leading-tight text-brand-deep">{tk(tot)}</p>
        <div className="callout callout-bad flex items-center gap-2"><Icon name="Clock" size={22} className="shrink-0" /><span>{t("bk.over")}: <b className="num">{tk(oldSum)}</b> ({t("bk.risky", { n: n(old.length) })})</span></div>
      </section>
      {l.map((c) => (
        <article key={c.id} className="card flex flex-col gap-3">
          <Row className="items-start">
            <div className="min-w-0"><b className="text-[1.1rem] block">{L(c.name)}</b><span className="muted">{L(c.area)}</span></div>
            <b className="num text-[1.35rem] shrink-0 whitespace-nowrap">{tk(s.baki[c.id])}</b>
          </Row>
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone={c.risk === "high" ? "bad" : c.risk === "medium" ? "warn" : "ok"}>{t("risk." + c.risk)}</Pill>
            <span className="muted">{t("bk.days", { d: n(c.days) })}</span>
            {s.sent[c.id] && <Pill tone="info" icon="Check">{t("bk.sent")}</Pill>}
          </div>
          <div className={`grid ${s.big ? "grid-cols-1" : "grid-cols-2"} gap-2.5`}>
            <Btn sm icon="HandCoins" className="whitespace-nowrap !px-3.5" onClick={() => act.openSheet({ kind: "collect", id: c.id })}>{t("bk.collect")}</Btn>
            <Btn sm variant="ghost" icon="MessageSquareHeart" className="whitespace-nowrap !px-3.5" onClick={() => act.openSheet({ kind: "nudge", id: c.id })}>{t("bk.nudge")}</Btn>
          </div>
        </article>
      ))}
    </div>
  );
}
