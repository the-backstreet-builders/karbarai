import { useState } from "react";
import { DB } from "../data/mock";
import { useApp, basket, cust, inv, pTotal } from "../store";
import { Btn, Chip, Icon, Pill, Row, Sheet, Stepper } from "../ui";

const BADGE = { sale: ["ok", "b.sale"], baki: ["bad", "b.baki"], restock: ["info", "b.restock"], baki_payment: ["ok", "b.pay"] };

/* ---------- voice confirm ---------- */
function Confirm({ sc }) {
  const { act, t, n, L, tk } = useApp();
  const [items, setItems] = useState(() => sc.items.map((x) => ({ ...x })));
  const [edit, setEdit] = useState(false);
  const p = { type: sc.type, pay: sc.pay, customerId: sc.customer, items, amount: sc.amount || 0 };
  const c = cust(sc.customer);
  const [tone, key] = BADGE[sc.type === "sale" && sc.pay === "baki" ? "baki" : sc.type];
  const tag = sc.type === "baki_payment" ? t("pay.from", { c: L(c.name) }) : sc.pay === "baki" ? t("pay.baki", { c: L(c.name) }) : t("pay.cash");
  const setQty = (i, d) => setItems((a) => a.map((x, k) => (k === i ? { ...x, qty: Math.max(0, x.qty + d) } : x)));
  const ok = () => { act.commit(p); act.closeSheet(); act.toast(t("saved")); };
  return (
    <Sheet title={t("c.title")} onClose={act.closeSheet}>
      <Row><Pill tone={tone}>{t(key)}</Pill><Pill tone={sc.pay === "baki" ? "bad" : "info"}>{tag}</Pill></Row>
      <div className="card !p-4 flex flex-col divide-y divide-line">
        {items.map((x, i) => (
          <div key={i} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <b className="block leading-snug">{L(inv(x.sku).name)}</b>
              {edit ? <div className="mt-2"><Stepper value={x.qty} unit={L(inv(x.sku).unit)} onMinus={() => setQty(i, -1)} onPlus={() => setQty(i, 1)} /></div>
                : <span className="muted">{n(x.qty)} {L(inv(x.sku).unit)}</span>}
            </div>
            <b className="num text-lg shrink-0 whitespace-nowrap">{tk(x.qty * x.price)}</b>
          </div>
        ))}
        {sc.type === "baki_payment" && <div className="muted">{L(c.name)}</div>}
      </div>
      <Row><span className="text-lg font-semibold">{t("total")}</span><b className="text-[1.85rem] num">{tk(pTotal(p))}</b></Row>
      <Btn block icon="Check" onClick={edit ? () => setEdit(false) : ok}>{edit ? t("save") : t("ok")}</Btn>
      <div className="grid grid-cols-2 gap-3">
        {items.length ? <Btn variant="soft" icon="Pencil" onClick={() => setEdit(true)} disabled={edit}>{t("edit")}</Btn> : <span />}
        <Btn variant="ghost" onClick={act.closeSheet}>{t("cancel")}</Btn>
      </div>
    </Sheet>
  );
}

/* ---------- quick tap ---------- */
function Quick({ sku }) {
  const { act, t, L, tk } = useApp();
  const q = DB.quickTap.find((x) => x.sku === sku);
  const [mult, setMult] = useState(1);
  const [pay, setPay] = useState("cash");
  const [who, setWho] = useState(DB.baki[0].id);
  const save = () => {
    act.commit({ type: "sale", pay, customerId: pay === "baki" ? who : null, items: [{ sku, qty: q.qty * mult, price: q.price }] });
    act.closeSheet(); act.toast(t("saved"));
  };
  return (
    <Sheet title={L(q.name)} onClose={act.closeSheet}>
      <div><p className="muted mb-2">{t("qt.qty")}</p>
        <Stepper value={mult} unit={L(q.unit)} min={1} max={20} onMinus={() => setMult(mult - 1)} onPlus={() => setMult(mult + 1)} /></div>
      <div><p className="muted mb-2">{t("qt.pay")}</p>
        <div className="flex gap-2"><Chip on={pay === "cash"} onClick={() => setPay("cash")}>{t("pay.cash")}</Chip><Chip on={pay === "baki"} onClick={() => setPay("baki")}>{t("h.baki")}</Chip></div></div>
      {pay === "baki" && <div><p className="muted mb-2">{t("qt.who")}</p>
        <div className="flex flex-wrap gap-2">{DB.baki.map((c) => <Chip key={c.id} on={who === c.id} onClick={() => setWho(c.id)}>{L(c.name)}</Chip>)}</div></div>}
      <Row><span className="text-lg font-semibold">{t("total")}</span><b className="text-[1.85rem] num">{tk(q.price * q.qty * mult)}</b></Row>
      <Btn block icon="Check" onClick={save}>{t("save")}</Btn>
    </Sheet>
  );
}

/* ---------- distributor order ---------- */
function Order() {
  const { s, act, t, n, L, tk } = useApp();
  const q = basket(s), lines = DB.restock.filter((c) => q[c.sku]);
  const total = lines.reduce((sum, c) => sum + q[c.sku] * c.cost, 0);
  const msg = [t("o.hello", { s: L(DB.shop.name) }), ...lines.map((c, i) => `${n(i + 1)}) ${L(c.pack)} × ${n(q[c.sku])} ${L(c.unit)}`), `${t("total")}: ${tk(total)}`, t("o.bye")].join("\n");
  return (
    <Sheet title={`${t("o.title")} · ${L(DB.shop.distributor)}`} onClose={act.closeSheet}>
      <div className="rounded-card bg-[#E6F6D8] border border-[#CFE8BB] p-5 whitespace-pre-line leading-relaxed text-[1.02rem]">{msg}</div>
      <div className="grid grid-cols-2 gap-3">
        <Btn variant="ghost" icon="Copy" onClick={() => { navigator.clipboard?.writeText(msg).catch(() => {}); act.toast(t("o.copied")); }}>{t("o.copy")}</Btn>
        <Btn icon="SendHorizontal" onClick={() => { act.set({ orderSent: true, sheet: null }); act.toast(t("o.sent")); }}>{t("o.send")}</Btn>
      </div>
    </Sheet>
  );
}

/* ---------- baki: take payment ---------- */
function Collect({ id }) {
  const { s, act, t, n, L, tk } = useApp();
  const c = cust(id), max = s.baki[id];
  const [amt, setAmt] = useState(Math.min(500, max));
  const steps = [100, 500];
  const save = () => { if (!amt) return; act.commit({ type: "baki_payment", pay: "cash", customerId: id, items: [], amount: amt }); act.closeSheet(); act.toast(t("bk.paid")); };
  return (
    <Sheet title={`${t("bk.pay")} · ${L(c.name)}`} onClose={act.closeSheet}>
      <p className="text-center text-[2.8rem] font-extrabold num text-brand-deep leading-tight py-1">{tk(amt)}</p>
      <div className="grid grid-cols-4 gap-2">
        {steps.map((d) => <button key={"m" + d} type="button" onClick={() => setAmt(Math.max(0, amt - d))} className="min-h-[54px] rounded-full bg-white border-2 border-line font-bold num active:scale-95">−{n(d)}</button>)}
        {steps.map((d) => <button key={"p" + d} type="button" onClick={() => setAmt(Math.min(max, amt + d))} className="min-h-[54px] rounded-full bg-brand-soft text-brand-deep font-bold num active:scale-95">+{n(d)}</button>)}
      </div>
      <Chip on={amt === max} onClick={() => setAmt(max)}>{t("bk.full")} · {tk(max)}</Chip>
      <Btn block icon="Check" onClick={save}>{t("save")}</Btn>
    </Sheet>
  );
}

function Nudge({ id }) {
  const { s, act, t, L, tk } = useApp();
  const c = cust(id);
  return (
    <Sheet title={t("bk.nudge")} onClose={act.closeSheet}>
      <div className="rounded-card bg-[#E6F6D8] border border-[#CFE8BB] p-5 leading-relaxed text-[1.02rem]">{t("bk.msg", { c: L(c.name), m: tk(s.baki[id]), s: L(DB.shop.name) })}</div>
      <Btn block icon="SendHorizontal" onClick={() => { act.set((p) => ({ sent: { ...p.sent, [id]: true }, sheet: null })); act.toast(t("bk.sent")); }}>{t("bk.mark")}</Btn>
    </Sheet>
  );
}

/* ---------- loan report preview ---------- */
function PassPreview() {
  const { act, t, n, L, tk } = useApp();
  const p = DB.passport;
  return (
    <Sheet title={t("ps.title")} onClose={act.closeSheet}>
      <div className="card flex flex-col gap-2.5">
        <b>{L(DB.shop.name)} · {L(DB.shop.area)}</b>
        <Row><span>{t("ps.score")}</span><b className="num">{n(p.score)}/{n(100)}</b></Row>
        <Row><span>{t("ps.avg")}</span><b className="num">{tk(p.avgDaily)}</b></Row>
        <Row><span>{t("ps.log")}</span><b className="num">{t("ps.days", { a: n(p.loggedDays) })}</b></Row>
        <Row><span>{t("ps.coll")}</span><b className="num">{n(p.collectionRate)}%</b></Row>
        <Row><span>{t("ps.turn")}</span><b className="num">{t("ps.d", { d: n(p.turnoverDays) })}</b></Row>
      </div>
    </Sheet>
  );
}

/* ---------- more menu ---------- */
const TOOLS = [
  ["khata", "ScanLine", "m.khata"], ["sheet", "FileSpreadsheet", "m.sheet"],
  ["score", "ChartNoAxesColumn", "m.score"], ["cal", "CalendarHeart", "m.cal"],
  ["pass", "BadgeCheck", "m.pass"], ["dist", "Truck", "m.dist"]
];
function More() {
  const { s, act, t } = useApp();
  const go = (k) => (k === "dist" ? act.set({ role: "dist", sheet: null, page: null }) : act.openPage(k));
  return (
    <Sheet title={t("m.title")} onClose={act.closeSheet}>
      <button type="button" onClick={() => act.set({ big: !s.big })} aria-pressed={s.big}
        className="bg-white rounded-full border border-line shadow-soft px-4 min-h-[58px] flex items-center gap-3 font-bold active:scale-[.98]">
        <Icon name="ALargeSmall" size={26} className="text-brand shrink-0" /><span className="flex-1 text-left">{t("m.big")}</span>
        <span className={`w-[68px] h-[38px] rounded-full relative transition-colors shrink-0 ${s.big ? "bg-brand" : "bg-[#CBD3CD]"}`}>
          <span className={`absolute top-[3px] left-[3px] w-[32px] h-[32px] rounded-full bg-white shadow transition-transform ${s.big ? "translate-x-[30px]" : ""}`} />
        </span>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        {TOOLS.map(([k, ic, lb]) => (
          <button key={k} type="button" onClick={() => go(k)}
            className="bg-white rounded-[24px] border border-line shadow-soft p-3.5 min-h-[92px] flex flex-col items-start justify-between gap-2 text-left active:scale-[.97] transition-transform">
            <span className="w-11 h-11 rounded-full bg-brand-soft text-brand-deep grid place-items-center shrink-0"><Icon name={ic} size={22} /></span>
            <b className="leading-snug text-[.97rem]">{t(lb)}</b>
          </button>
        ))}
      </div>

      <button type="button" onClick={() => go("demo")}
        className="bg-white rounded-full border border-line shadow-soft px-4 min-h-[56px] flex items-center gap-3 font-bold active:scale-[.98] text-left">
        <span className="w-10 h-10 rounded-full bg-brand-soft text-brand-deep grid place-items-center shrink-0"><Icon name="FlaskConical" size={20} /></span>
        <span className="flex-1">{t("m.demo")}</span>
        <Icon name="ChevronRight" size={20} className="text-stone" />
      </button>
    </Sheet>
  );
}

export default function SheetHost() {
  const { s } = useApp();
  const sh = s.sheet;
  if (!sh) return null;
  return sh.kind === "confirm" ? <Confirm sc={sh.sc} />
    : sh.kind === "quick" ? <Quick sku={sh.sku} />
    : sh.kind === "order" ? <Order />
    : sh.kind === "collect" ? <Collect id={sh.id} />
    : sh.kind === "nudge" ? <Nudge id={sh.id} />
    : sh.kind === "pass" ? <PassPreview />
    : sh.kind === "more" ? <More /> : null;
}
