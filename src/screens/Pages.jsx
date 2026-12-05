import { useState } from "react";
import { DB } from "../data/mock";
import { formatBnDate } from "../i18n";
import { useApp } from "../store";
import { Btn, Icon, PageShell, Pill, Row, Switch } from "../ui";

/* ---------- khata photo import (simulated scan) ---------- */
function Khata() {
  const { s, act, t, n, L, tk } = useApp();
  const [scanning, setScanning] = useState(false);
  const rows = DB.khataRows;
  const line = (r) => (r.kind === "baki" ? `${L(r.label)} ${n(r.amount)}` : `${L(r.label)}  ${n(r.qty)} ${L(r.unit)}  ${n(r.price)}`);
  const scan = () => { setScanning(true); setTimeout(() => { setScanning(false); act.set({ khata: true }); }, 1200); };
  const imp = () => {
    const rs = rows.filter((r) => r.kind === "restock");
    act.commit({ type: "restock", pay: "cash", customerId: null, items: rs.map((r) => ({ sku: r.sku, qty: r.qty, price: r.price })) });
    const b = rows.find((r) => r.kind === "baki");
    act.set((p) => ({
      baki: { ...p.baki, "cust-monir": p.baki["cust-monir"] + b.amount }, imported: true,
      txs: [{ id: "tx-k" + Date.now(), time: { bn: "এইমাত্র", en: "Just now" }, type: "sale", pay: "baki", who: b.customer, summary: { bn: "খাতা থেকে বাকি", en: "Baki from khata" }, amount: b.amount, profit: 0 }, ...p.txs]
    }));
    act.toast(t("kh.done", { n: n(rows.length) }));
  };
  return (
    <PageShell title={t("kh.title")} onBack={act.closePage}>
      <p className="muted px-1 -mt-1">{t("kh.hint")}</p>
      <div className="relative rounded-card overflow-hidden bg-[#FBF6E4] border border-[#E6DDB8] shadow-soft p-5 -rotate-1"
        style={{ backgroundImage: "repeating-linear-gradient(transparent 0 34px, #E3D9B0 34px 35px)" }}>
        {rows.map((r, i) => <div key={i} className="text-[1.05rem] leading-[35px] text-[#2B3A55] font-medium">{line(r)}</div>)}
        {scanning && <div className="absolute left-0 right-0 top-0 h-1 bg-brand shadow-[0_0_24px_6px_rgba(15,107,84,.5)] scan-line" style={{ height: 6 }} />}
      </div>
      {!s.khata ? (
        <Btn block variant="accent" icon={scanning ? "LoaderCircle" : "ScanLine"} disabled={scanning} onClick={scan}>{scanning ? t("kh.scanning") : t("kh.sample")}</Btn>
      ) : (
        <>
          <section className="card flex flex-col divide-y divide-line !p-4">
            {rows.map((r, i) => (
              <div key={i} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div className="min-w-0"><b>{L(r.label)}</b><p className="muted">{r.kind === "baki" ? "" : `${n(r.qty)} ${L(r.unit)} · `}{tk(r.kind === "baki" ? r.amount : r.qty * r.price)}</p></div>
                {r.conf < 80 ? <Pill tone="warn" icon="Pencil">{t("kh.review")}</Pill> : <Pill tone="ok">{t("kh.sure", { p: n(r.conf) })}</Pill>}
              </div>
            ))}
          </section>
          {s.imported ? <div><Pill tone="ok" icon="Check">{t("kh.in")}</Pill></div> : <Btn block icon="Download" onClick={imp}>{t("kh.import", { n: n(rows.length) })}</Btn>}
        </>
      )}
    </PageShell>
  );
}

/* ---------- daily sheet + real client-side CSV ---------- */
const BK = { sale: "b.sale", restock: "b.restock", baki_payment: "b.pay" };
function SheetPage() {
  const { s, act, t, n, L, tk, lang } = useApp();
  const csv = () => {
    const now = new Date();
    const dateStr = lang === "bn" ? formatBnDate(now) : now.toISOString().slice(0, 10);
    const rows = [t("csv.h")];
    s.txs.forEach((x) => rows.push([dateStr, t(x.type === "sale" && x.pay === "baki" ? "b.baki" : BK[x.type]), L(x.who), L(x.summary), lang === "bn" ? n(x.amount) : x.amount, t(x.pay === "baki" ? "h.baki" : "h.cash"), lang === "bn" ? n(Math.round(x.profit)) : Math.round(x.profit)]));
    const text = "\uFEFF" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    a.download = lang === "bn" ? `কারবার-এআই-হিসাব-${dateStr}.csv` : `karbarai-sheet-${dateStr}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    act.toast(t("csv.done"));
  };
  return (
    <PageShell title={t("sh.title")} onBack={act.closePage}>
      <section className="card flex flex-col divide-y divide-line !p-4">
        {s.txs.map((x) => (
          <div key={x.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
            <div className="min-w-0"><b>{L(x.who)}</b><p className="muted leading-snug">{L(x.summary)}</p></div>
            <div className="text-right shrink-0"><b className="num whitespace-nowrap">{tk(x.amount)}</b><p className="muted">{t(x.pay === "baki" ? "h.baki" : "h.cash")}</p></div>
          </div>
        ))}
      </section>
      <Btn block icon="Download" onClick={csv}>{t("csv")}</Btn>
    </PageShell>
  );
}

/* ---------- scorecard ---------- */
function Score() {
  const { act, t, n, tk } = useApp();
  const a = DB.scorecard.naive, b = DB.scorecard.karbar;
  const BarRow = ({ label, v, good }) => (
    <div>
      <Row className="mb-1.5"><span className="font-semibold">{label}</span><b className="num">{n(v)}%</b></Row>
      <div className="h-8 rounded-full bg-[#E9EEEA] overflow-hidden"><div className={`h-full rounded-full ${good ? "bg-brand" : "bg-[#B9C2BC]"}`} style={{ width: `${v}%` }} /></div>
    </div>
  );
  return (
    <PageShell title={t("sc.title")} onBack={act.closePage}>
      <section className="card flex flex-col gap-4">
        <b>{t("sc.acc")}</b>
        <BarRow label={t("sc.naive")} v={a.accuracy} />
        <BarRow label={t("brand")} v={b.accuracy} good />
        <div className="flex flex-col gap-2 muted">
          <p className="leading-snug">{t("sc.naive")}: {t("sc.out", { n: n(a.stockouts) })} · <span className="whitespace-nowrap">{t("sc.spoil", { m: tk(a.spoilage) })}</span></p>
          <p className="text-brand-deep font-semibold leading-snug">{t("brand")}: {t("sc.out", { n: n(b.stockouts) })} · <span className="whitespace-nowrap">{t("sc.spoil", { m: tk(b.spoilage) })}</span></p>
        </div>
        <div className="callout callout-ok font-bold text-lg">{t("sc.save", { m: tk(a.spoilage - b.spoilage) })}</div>
        <p className="muted">{t("sc.note")}</p>
      </section>
    </PageShell>
  );
}

/* ---------- seasonal calendar ---------- */
function Cal() {
  const { act, t, n, L } = useApp();
  return (
    <PageShell title={t("m.cal")} onBack={act.closePage}>
      {["ramadan", "monsoon", "normal"].map((k) => { const s = DB.seasons[k]; return (
        <section key={k} className="card flex flex-col gap-4">
          <b className="text-lg">{L(s.title)}</b>
          {s.items.map((it, i) => (
            <div key={i}>
              <Row><span className="font-semibold">{L(it.name)}</span><b className="num text-amber-deep">{t("s.lift", { p: n(it.lift) })}</b></Row>
              <div className="h-3 rounded-full bg-[#E9EEEA] my-1.5 overflow-hidden"><div className="h-full rounded-full bg-amber" style={{ width: `${Math.min(100, it.lift / 2.2)}%` }} /></div>
              <span className="muted">{L(it.tip)}</span>
            </div>
          ))}
        </section>
      ); })}
    </PageShell>
  );
}

/* ---------- loan readiness ---------- */
function Pass() {
  const { s, act, t, n, tk } = useApp();
  const p = DB.passport, len = 188.5;
  return (
    <PageShell title={t("ps.title")} onBack={act.closePage}>
      <section className="card flex items-center gap-4">
        <div className="flex-1"><b className="block">{t("ps.consent")}</b><span className="muted">{t("ps.own")}</span></div>
        <Switch on={s.consent} onChange={() => act.set({ consent: !s.consent })} label={t("ps.consent")} />
      </section>
      <section className="card flex flex-col items-center gap-2">
        <svg viewBox="0 0 140 84" className="w-60" role="img" aria-label={`${n(p.score)}/${n(100)}`}>
          <path d="M10 74 A60 60 0 0 1 130 74" fill="none" strokeWidth="14" stroke="#E9EEEA" strokeLinecap="round" />
          <path d="M10 74 A60 60 0 0 1 130 74" fill="none" strokeWidth="14" strokeLinecap="round" stroke="#0F6B54" strokeDasharray={`${(len * p.score) / 100} ${len}`} />
        </svg>
        <p className="text-[2.45rem] font-extrabold num leading-tight -mt-8">{n(p.score)}<span className="text-xl text-stone">/{n(100)}</span></p>
        <Pill tone="ok">{t("ps.good")}</Pill>
      </section>
      <section className="card flex flex-col gap-3">
        <Row><span>{t("ps.avg")}</span><b className="num">{tk(p.avgDaily)}</b></Row>
        <Row><span>{t("ps.log")}</span><b className="num">{t("ps.days", { a: n(p.loggedDays) })}</b></Row>
        <Row><span>{t("ps.coll")}</span><b className="num">{n(p.collectionRate)}%</b></Row>
        <Row><span>{t("ps.turn")}</span><b className="num">{t("ps.d", { d: n(p.turnoverDays) })}</b></Row>
      </section>
      {s.consent ? <Btn block icon="FileText" onClick={() => act.openSheet({ kind: "pass" })}>{t("ps.prev")}</Btn> : <p className="muted text-center">{t("ps.lock")}</p>}
    </PageShell>
  );
}

/* ---------- demo settings (judges) ---------- */
function Demo() {
  const { s, act, t, lang } = useApp();
  const jump = (k) => {
    if (k === "dist") return act.set({ role: "dist", page: null });
    if (k === "voice") return act.set({ role: "shop", tab: "desk", page: null, autoVoice: "v-cash" });
    if (k === "restock") return act.set({ role: "shop", tab: "restock", page: null, budget: 5000, adj: {}, excl: {} });
    act.set({ role: "shop", tab: "baki", page: null, sheet: { kind: "collect", id: "cust-hasan" } });
  };
  const W = [["voice", "Mic", "w.1"], ["restock", "ShoppingBasket", "w.2"], ["baki", "HandCoins", "w.3"], ["dist", "Truck", "w.4"]];
  return (
    <PageShell title={t("dm.title")} onBack={act.closePage}>
      <p className="muted px-1 -mt-1">{t("dm.sub")}</p>
      <section className="card flex items-center gap-4">
        <div className="flex-1"><b className="block">{t("dm.net")}</b><span className="muted leading-snug">{t("dm.netSub")}</span></div>
        <Switch on={!s.online} onChange={act.toggleNet} label={t("dm.net")} />
      </section>
      <section className="card flex flex-col gap-2.5">
        <b>{t("dm.walk")}</b>
        {W.map(([k, ic, lb]) => (
          <button key={k} type="button" onClick={() => jump(k)} className="min-h-[56px] rounded-full bg-brand-soft text-brand-deep px-5 flex items-center gap-3 font-bold active:scale-[.98] text-left">
            <Icon name={ic} size={24} /><span className="flex-1">{t(lb)}</span><Icon name="ChevronRight" size={20} />
          </button>
        ))}
      </section>
      <Btn block variant="ghost" icon="RotateCcw" onClick={() => { act.reset(); act.toast(t("dm.reset.done")); }}>{t("dm.reset")}</Btn>
      <section className="card flex items-center gap-4 !p-4">
        <div className="flex-1"><b className="block text-[.95rem]">{t("dm.lang")}</b><span className="muted text-sm">{t("dm.langSub")}</span></div>
        <Switch on={lang === "en"} onChange={() => act.set({ lang: lang === "bn" ? "en" : "bn" })} label={t("dm.lang")} />
      </section>
    </PageShell>
  );
}

export default function Pages() {
  const { s } = useApp();
  const P = { khata: Khata, sheet: SheetPage, score: Score, cal: Cal, pass: Pass, demo: Demo }[s.page];
  return P ? <P /> : null;
}
