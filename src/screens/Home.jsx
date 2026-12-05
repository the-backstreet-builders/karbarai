import { useEffect, useRef, useState } from "react";
import { DB } from "../data/mock";
import { useApp, alertCounts, inv } from "../store";
import { Icon, Pill, Row } from "../ui";

const TONE = { ok: "bg-brand-soft text-brand-deep", bad: "bg-rose-soft text-rose", info: "bg-[#E8EEF9] text-[#2B4C86]" };
const BADGE = { sale: ["ok", "b.sale"], baki: ["bad", "b.baki"], restock: ["info", "b.restock"], baki_payment: ["ok", "b.pay"] };
export const badgeOf = (x) => BADGE[x.type === "sale" && x.pay === "baki" ? "baki" : x.type];

function Mic() {
  const { s, act, t, L } = useApp();
  const [run, setRun] = useState(null); // { sc, text }
  const timer = useRef();

  const start = (sc) => {
    if (run) return;
    setRun({ sc, text: "" });
    const full = L(sc.transcript); let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      setRun((r) => (r ? { ...r, text: full.slice(0, i) } : r));
      if (i >= full.length) {
        clearInterval(timer.current);
        setTimeout(() => { setRun(null); act.openSheet({ kind: "confirm", sc }); }, 320);
      }
    }, Math.max(14, 1200 / full.length));
  };
  useEffect(() => () => clearInterval(timer.current), []);

  /* Judge walkthrough can request a scripted voice entry. */
  useEffect(() => {
    if (s.autoVoice) { act.set({ autoVoice: null }); setTimeout(() => start(DB.voiceScenarios.find((x) => x.id === s.autoVoice)), 240); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.autoVoice]);

  const nextScenario = () => { const sc = DB.voiceScenarios[s.voiceIdx % DB.voiceScenarios.length]; act.set({ voiceIdx: s.voiceIdx + 1 }); start(sc); };

  return (
    <section className="flex flex-col items-center gap-3 pt-1" aria-label={t("mic.tap")}>
      <div className="relative grid place-items-center w-[172px] h-[172px]">
        {run && <><span className="absolute inset-3 rounded-full bg-amber/50 ring-pulse" /><span className="absolute inset-3 rounded-full bg-amber/40 ring-pulse d2" /></>}
        <button type="button" onClick={nextScenario} aria-label={t("mic.tap")}
          className={`relative w-[142px] h-[142px] rounded-full bg-amber text-amber-ink grid place-items-center shadow-glow active:scale-95 transition-transform duration-150 ${run ? "scale-105" : ""}`}>
          <Icon name="Mic" size={66} strokeWidth={2.2} />
        </button>
      </div>
      <h2 className="text-[1.32rem] font-extrabold -mt-2">{run ? t("mic.listen") : t("mic.tap")}</h2>

      {run && (
        <div className="w-full min-h-[76px] rounded-card bg-white border-2 border-dashed border-brand-mid px-5 py-3.5 text-[1.08rem] leading-relaxed text-ink anim-fade" aria-live="polite">
          {run.text}
        </div>
      )}

      <p className="muted self-start px-2 pt-1 -mb-1 font-semibold">{t("mic.try")}</p>
      <div className="w-full flex flex-col gap-2.5">
        {DB.voiceScenarios.map((sc) => (
          <button key={sc.id} type="button" onClick={() => start(sc)} disabled={!!run}
            className="w-full text-left bg-white rounded-[26px] border border-line shadow-soft p-3.5 pr-4 flex items-center gap-3.5 active:scale-[.98] transition-transform disabled:opacity-60">
            <span className={`w-13 h-13 min-w-[52px] min-h-[52px] rounded-full grid place-items-center shrink-0 ${TONE[sc.tone]}`}><Icon name={sc.icon} size={26} /></span>
            <span className="flex-1 min-w-0">
              <b className="block text-[1.03rem] leading-snug">{L(sc.label)}</b>
              <span className="block text-stone text-[.89rem] leading-snug line-clamp-2">“{L(sc.transcript)}”</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Summary() {
  const { s, t, n, L } = useApp();
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const timer = useRef();
  const lines = [
    t("sum.l1", { p: n(s.kpi.profit) }),
    t("sum.l2", { top: L(inv("rice-miniket").name) }),
    t("sum.l3")
  ];
  const stop = () => { clearInterval(timer.current); setOn(false); setI(0); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
  useEffect(() => stop, []); // eslint-disable-line
  const say = (idx) => {
    if ("speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(lines[idx]); u.lang = s.lang === "bn" ? "bn-BD" : "en-US"; speechSynthesis.speak(u); }
  };
  const toggle = () => {
    if (on) return stop();
    let idx = 0; setOn(true); setI(1); say(0);
    timer.current = setInterval(() => { idx += 1; if (idx >= lines.length) return stop(); setI(idx + 1); say(idx); }, 2800);
  };
  return (
    <section className="card flex flex-col gap-3.5">
      <Row>
        <div><h3 className="font-extrabold text-lg">{t("sum.title")}</h3><p className="muted">{t("sum.sub")}</p></div>
        <button type="button" onClick={toggle} aria-label={on ? t("sum.pause") : t("sum.play")}
          className="w-15 h-15 min-w-[58px] min-h-[58px] rounded-full bg-brand text-white grid place-items-center shadow-soft active:scale-95 shrink-0">
          <Icon name={on ? "Pause" : "Volume2"} size={28} />
        </button>
      </Row>
      <p className="text-[1.02rem] leading-relaxed" aria-live="polite">
        {lines.map((l, k) => <span key={k} className={`transition-colors duration-300 ${k < i ? "text-brand-deep font-semibold" : "text-stone"}`}>{l} </span>)}
      </p>
    </section>
  );
}

export default function Home() {
  const { s, act, t, n, L, tk } = useApp();
  const a = alertCounts(s), k = s.kpi;
  const up = Math.round((k.sales / DB.kpis.yesterdaySales - 1) * 100);
  return (
    <div className="flex flex-col gap-4 anim-fade">
      <div className="px-1 flex items-center justify-between gap-2">
        <p className="text-stone font-medium text-[.95rem]">{t("greet")}, {L(DB.shop.owner)}</p>
        <Pill tone="warn">{t("demo")}</Pill>
      </div>

      <section className="rounded-card bg-gradient-to-br from-brand to-brand-deep text-white p-5 shadow-lift flex flex-col gap-3.5">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <p className="text-white/80 font-medium text-[.95rem]">{t("h.profit")}</p>
            <p className="text-[2.45rem] leading-tight font-extrabold num">{tk(k.profit)}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1 text-[.84rem] font-semibold mt-1">
            <Icon name="TrendingUp" size={16} />{t("h.vsY", { p: n(up) })}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[["h.sales", k.sales], ["h.cash", k.cash], ["h.baki", k.baki]].map(([l, v]) => (
            <div key={l} className="rounded-2xl bg-white/12 bg-white/10 px-3 py-2">
              <p className="text-white/75 text-[.8rem]">{t(l)}</p>
              <p className="font-bold num text-[.96rem] whitespace-nowrap">{tk(v)}</p>
            </div>
          ))}
        </div>
      </section>

      <Mic />

      <button type="button" onClick={() => act.go("stock", { filter: "low" })}
        className="w-full rounded-full bg-amber-soft text-amber-deep px-5 min-h-[58px] flex items-center gap-3 font-semibold active:scale-[.98] transition-transform text-left">
        <Icon name="TriangleAlert" size={24} className="shrink-0" />
        <span className="flex-1 leading-snug">{t("h.alerts", { n: n(a.low), m: n(a.exp) })}</span>
        <Icon name="ChevronRight" size={22} className="shrink-0" />
      </button>

      <section className="card flex flex-col gap-3.5">
        <div><h3 className="font-extrabold text-lg">{t("h.quick")}</h3><p className="muted">{t("h.quickSub")}</p></div>
        <div className="grid grid-cols-4 gap-x-2 gap-y-3.5">
          {DB.quickTap.map((q) => (
            <button key={q.sku} type="button" onClick={() => act.openSheet({ kind: "quick", sku: q.sku })} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
              <span className="w-[62px] h-[62px] rounded-full bg-brand-soft text-brand-deep grid place-items-center"><Icon name={q.icon} size={28} /></span>
              <span className="text-[.88rem] font-semibold">{L(q.name)}</span>
            </button>
          ))}
        </div>
      </section>

      <Summary />

      <section className="card flex flex-col gap-3">
        <h3 className="font-extrabold text-lg">{t("h.recent")}</h3>
        <ul className="flex flex-col divide-y divide-line">
          {s.txs.map((x) => { const [tone, key] = badgeOf(x); return (
            <li key={x.id} className="py-3 flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <Pill tone={tone}>{t(key)}</Pill>
                <p className="font-semibold mt-1">{L(x.who)} <span className="muted font-normal">· {L(x.time)}</span></p>
                <p className="muted leading-snug">{L(x.summary)}</p>
              </div>
              <b className="num text-lg whitespace-nowrap shrink-0">{tk(x.amount)}</b>
            </li>
          ); })}
        </ul>
      </section>
    </div>
  );
}
