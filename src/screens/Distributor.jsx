import { DB } from "../data/mock";
import { useApp } from "../store";
import { Btn, Icon, Pill, Row } from "../ui";

const HEAT = { high: "bg-rose text-white", medium: "bg-amber text-amber-ink", low: "bg-brand-mid text-brand-deep" };

export default function Distributor() {
  const { s, act, t, n, L, tk } = useApp();
  const d = DB.distributor;
  return (
    <div className="flex flex-col gap-4 anim-fade">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Btn variant="ghost" sm icon="ArrowLeft" onClick={() => act.set({ role: "shop" })}>{t("ds.back")}</Btn>
        <Btn variant="soft" sm icon="FlaskConical" onClick={() => act.openPage("demo")}>{t("m.demo")}</Btn>
      </div>

      <section className="card flex items-center gap-4">
        <span className="w-15 h-15 min-w-[60px] min-h-[60px] rounded-full bg-brand text-white grid place-items-center shrink-0"><Icon name="Truck" size={30} /></span>
        <div><h1 className="h-title">{L(d.name)}</h1><p className="muted">{L(d.zone)} · {t("ds.conn", { n: n(d.connected) })}</p></div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[["ds.risk", t("ds.shops", { n: n(d.stockoutRisk) }), "text-rose"], ["ds.auto", tk(d.autoOrders), "text-brand-deep"], ["ds.exp", n(d.expiryDrop) + "%", "text-brand-deep"]].map(([l, v, c]) => (
          <div key={l} className="card"><p className="muted">{t(l)}</p><b className={`text-[1.75rem] num ${c}`}>{v}</b></div>
        ))}
      </section>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-4 items-start">
        <section className="card flex flex-col gap-3">
          <h3 className="font-extrabold text-lg">{t("ds.list")}</h3>
          <p className="muted leading-snug">{t("ds.priv")}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" aria-label={t("ds.heat")}>
            {d.shops.map((x, i) => <div key={i} className={`rounded-3xl py-3 px-2.5 text-center text-[.84rem] font-bold leading-snug ${HEAT[x.urgency]}`}>{L(x.zone)}</div>)}
          </div>
          <ul className="flex flex-col divide-y divide-line">
            {d.shops.map((x, i) => (
              <li key={i} className="py-3 flex items-start justify-between gap-3">
                <div className="min-w-0"><b className="block">{L(x.shop)}</b><span className="muted block">{L(x.zone)}</span><span className="leading-snug block">{L(x.need)}</span></div>
                <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                  <Pill tone={x.urgency === "high" ? "bad" : x.urgency === "medium" ? "warn" : "ok"}>{t("u." + x.urgency, { h: n(x.hours) })}</Pill>
                  <span className="muted num whitespace-nowrap">{tk(x.value)}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="card flex flex-col gap-3">
          <h3 className="font-extrabold text-lg">{t("ds.van")}</h3>
          <ul className="flex flex-col divide-y divide-line">
            {d.vanLoad.map((v, i) => <li key={i}><Row className="py-3"><span>{L(v.item)}</span><b>{L(v.qty)}</b></Row></li>)}
          </ul>
          {s.dispatched ? <div><Pill tone="ok" icon="Check">{t("ds.done")}</Pill></div>
            : <Btn block icon="Truck" onClick={() => { act.set({ dispatched: true }); act.toast(t("ds.done")); }}>{t("ds.go")}</Btn>}
        </section>
      </div>
    </div>
  );
}
