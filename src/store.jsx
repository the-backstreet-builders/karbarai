import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { DB } from "./data/mock";
import { formatBnTime, makeI18n } from "./i18n";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const inv = (sku) => DB.inventory.find((i) => i.sku === sku);
const cust = (id) => DB.baki.find((c) => c.id === id);
export { inv, cust };

const freshState = (keep = {}) => ({
  lang: keep.lang || "bn", big: !!keep.big,
  role: "shop", tab: "desk", page: null, sheet: null, online: true, queue: 0, filter: "all",
  kpi: { sales: DB.kpis.salesToday, profit: DB.kpis.profitToday, cash: DB.kpis.cashToday, baki: DB.kpis.bakiGivenToday },
  stock: Object.fromEntries(DB.inventory.map((i) => [i.sku, i.stock])),
  baki: Object.fromEntries(DB.baki.map((c) => [c.id, c.amount])),
  sent: {}, txs: DB.transactions.map((x) => ({ ...x })), offers: {},
  budget: 5000, season: "normal", adj: {}, excl: {}, orderSent: false,
  khata: false, imported: false, consent: false, dispatched: false, voiceIdx: 0
});

const pTotal = (p) => (p.type === "baki_payment" ? p.amount : p.items.reduce((s, x) => s + x.qty * x.price, 0));
export { pTotal };

/* Pure: apply a confirmed entry to the in-memory shop state. */
function applyEntry(s, p) {
  const tot = pTotal(p), c = cust(p.customerId);
  const stock = { ...s.stock }, baki = { ...s.baki }, kpi = { ...s.kpi };
  let profit = 0;
  if (p.type === "sale") {
    profit = p.items.reduce((a, x) => a + (x.price - inv(x.sku).buy) * x.qty, 0);
    kpi.sales += tot; kpi.profit += profit;
    if (p.pay === "baki" && c) { kpi.baki += tot; baki[c.id] += tot; } else kpi.cash += tot;
    p.items.forEach((x) => (stock[x.sku] = Math.max(0, stock[x.sku] - x.qty)));
  } else if (p.type === "restock") {
    p.items.forEach((x) => (stock[x.sku] += x.qty));
  } else if (c) {
    baki[c.id] = Math.max(0, baki[c.id] - tot); kpi.cash += tot;
  }
  const names = (lang) => {
    const f = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-IN", { maximumFractionDigits: 1 });
    return p.items.map((x) => `${inv(x.sku).name[lang]} ${f.format(x.qty)}`).join(", ");
  };
  const d = new Date(), o = { hour: "2-digit", minute: "2-digit" };
  const tx = {
    id: "tx-" + Date.now() + Math.random(), type: p.type, pay: p.pay, amount: tot, profit,
    time: { bn: formatBnTime(d), en: d.toLocaleTimeString("en-US", o) },
    who: c ? c.name : p.type === "restock" ? DB.shop.distributor : { bn: "নগদ ক্রেতা", en: "Walk-in customer" },
    summary: p.type === "baki_payment" ? { bn: "বাকি পরিশোধ", en: "Baki payment" } : p.summary || { bn: names("bn"), en: names("en") }
  };
  return { ...s, stock, baki, kpi, txs: [tx, ...s.txs], queue: s.online ? s.queue : s.queue + 1 };
}

export function AppProvider({ children }) {
  const [s, setS] = useState(() => {
    let keep = {};
    try { keep = JSON.parse(localStorage.getItem("karbar-prefs") || "{}"); } catch { /* ignore */ }
    return freshState(keep);
  });
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef();
  const i18n = useMemo(() => makeI18n(s.lang), [s.lang]);

  useEffect(() => {
    document.documentElement.lang = s.lang === "bn" ? "bn" : "en";
    document.documentElement.classList.toggle("big", s.big);
    document.title = i18n.t("brand");
    try { localStorage.setItem("karbar-prefs", JSON.stringify({ lang: s.lang, big: s.big })); } catch { /* ignore */ }
  }, [s.lang, s.big, i18n]);

  const toast = useCallback((msg) => {
    setToastMsg(msg); clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const set = useCallback((patch) => setS((p) => ({ ...p, ...(typeof patch === "function" ? patch(p) : patch) })), []);

  const act = useMemo(() => ({
    set,
    go: (tab, extra = {}) => set({ tab, page: null, role: "shop", ...extra }),
    openSheet: (sheet) => set({ sheet }),
    closeSheet: () => set({ sheet: null }),
    openPage: (page) => set({ page, sheet: null }),
    closePage: () => set({ page: null }),
    commit: (p) => setS((prev) => applyEntry(prev, p)),
    toggleNet: () => setS((p) => {
      const online = !p.online;
      if (online && p.queue > 0) setTimeout(() => toast(i18n.t("synced")), 60);
      return { ...p, online, queue: online ? 0 : p.queue };
    }),
    reset: () => setS((p) => freshState({ lang: p.lang, big: p.big })),
    toast
  }), [set, toast, i18n]);

  const value = { s, act, toastMsg, ...i18n };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/* ---------- derived helpers ---------- */
export const daysLeft = (s, sku) => s.stock[sku] / inv(sku).demand;
export const isLow = (s, i) => daysLeft(s, i.sku) <= 3;
export const alertCounts = (s) => ({ low: DB.inventory.filter((i) => isLow(s, i)).length, exp: DB.inventory.filter((i) => i.fefo).length });

/* ---------- restock basket (client-side profit-per-taka pick) ---------- */
const BOOST = { normal: {}, ramadan: { "sugar-loose": 1.4, "oil-rupchanda": 1.3, "lentil-masoor": 1.3 }, monsoon: { "rice-miniket": 1.2, "lentil-masoor": 1.2 } };
export const hikeOf = (c) => (c.reasons.find((r) => r.k === "hike") || {}).extra || 0;
export function basket(s) {
  const worth = (c) => (c.profit + c.saved + hikeOf(c)) * (BOOST[s.season][c.sku] || 1);
  let left = s.budget; const q = {};
  const order = [...DB.restock].sort((a, b) => worth(b) / b.cost - worth(a) / a.cost);
  for (let p = 0; p < 3; p++) order.forEach((c) => { if ((q[c.sku] || 0) < c.maxUnits && c.cost <= left) { q[c.sku] = (q[c.sku] || 0) + 1; left -= c.cost; } });
  DB.restock.forEach((c) => { if (s.adj[c.sku] !== undefined) q[c.sku] = s.adj[c.sku]; if (s.excl[c.sku]) q[c.sku] = 0; });
  return q;
}
