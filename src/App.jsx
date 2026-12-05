import { useEffect, useRef } from "react";
import { useApp } from "./store";
import { Icon, Logo } from "./ui";
import Home from "./screens/Home";
import Stock from "./screens/Stock";
import Restock from "./screens/Restock";
import Baki from "./screens/Baki";
import Distributor from "./screens/Distributor";
import Pages from "./screens/Pages";
import SheetHost from "./screens/Sheets";
import { DB } from "./data/mock";

const TABS = [["desk", "NotebookPen", "nav.desk"], ["stock", "Package", "nav.stock"], ["restock", "ShoppingBasket", "nav.restock"], ["baki", "HandCoins", "nav.baki"]];
const SCREENS = { desk: Home, stock: Stock, restock: Restock, baki: Baki };

export default function App() {
  const { s, act, t, n, L, toastMsg } = useApp();
  const dist = s.role === "dist";
  const Screen = SCREENS[s.tab];
  const scroller = useRef(null);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [s.tab, s.role]);

  const toastBottom = dist || s.page ? "bottom-7" : "bottom-24";

  return (
    <div className="h-full flex items-center justify-center sm:p-4">
      {!dist && (
        <button type="button" onClick={() => act.openPage("demo")}
          className="hidden sm:inline-flex fixed top-4 right-4 z-50 items-center gap-2 h-12 px-5 rounded-full bg-white border border-line text-brand-deep font-bold shadow-soft hover:bg-brand-soft transition-colors">
          <Icon name="FlaskConical" size={20} />{t("m.demo")}
        </button>
      )}

      <div className={`relative w-full h-full sm:h-[min(900px,100%)] bg-canvas flex flex-col overflow-hidden sm:rounded-[44px] sm:border-[8px] sm:border-white shadow-lift ${dist ? "md:max-w-[1040px]" : "sm:max-w-[430px]"} transition-[max-width] duration-300`}>
        {!dist && (
          <header className="flex items-center gap-3 px-5 pt-4 pb-2.5 shrink-0">
            <Logo size={48} />
            <div className="min-w-0 flex-1 leading-snug">
              <b className="block text-[1.12rem] font-extrabold text-brand-deep">{L(DB.shop.name)}</b>
              <span className="block text-stone text-[.88rem]">{L(DB.shop.area)}</span>
            </div>
            <button type="button" onClick={() => act.openSheet({ kind: "more" })} aria-label={t("more")}
              className="h-12 pl-4 pr-4 rounded-full bg-white border-2 border-brand-mid shadow-soft inline-flex items-center gap-1.5 font-bold text-brand-deep active:scale-95 transition-transform shrink-0">
              <Icon name="LayoutGrid" size={21} />{t("more")}
            </button>
          </header>
        )}

        {!s.online && !dist && (
          <div role="status" className="mx-5 mb-2 rounded-full bg-amber-soft text-amber-deep px-4 py-2 text-[.9rem] font-semibold flex items-center gap-2 anim-fade shrink-0">
            <Icon name="WifiOff" size={20} className="shrink-0" /><span>{t("offline", { n: n(s.queue) })}</span>
          </div>
        )}

        <main ref={scroller} className={`flex-1 min-h-0 overflow-y-auto overscroll-contain clean-scroll px-5 ${dist ? "pt-5 pb-12" : "pt-1.5 pb-8"}`} tabIndex={-1}>
          {dist ? <Distributor /> : <Screen key={s.tab} />}
        </main>

        {!dist && (
          <nav aria-label="প্রধান" className="px-4 pb-3.5 pt-1.5 bg-canvas shrink-0">
            <div className="grid grid-cols-4 gap-1.5 bg-white rounded-full p-1.5 shadow-lift border border-line/70">
              {TABS.map(([k, ic, lb]) => {
                const on = s.tab === k;
                return (
                  <button key={k} type="button" aria-current={on ? "page" : undefined} onClick={() => act.go(k)}
                    className={`rounded-full min-h-[60px] flex flex-col items-center justify-center gap-0.5 font-bold text-[.86rem] transition-colors duration-200 active:scale-95 ${on ? "bg-brand text-white shadow-soft" : "text-stone"}`}>
                    <Icon name={ic} size={24} strokeWidth={on ? 2.4 : 2} />{t(lb)}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        <Pages />
        <SheetHost />

        {toastMsg && (
          <div role="status" className={`pointer-events-none absolute z-50 inset-x-4 ${toastBottom} flex justify-center`}>
            <div className="max-w-full bg-[#13201A] text-white rounded-full px-5 py-3 font-bold shadow-lift flex items-center gap-2 anim-rise whitespace-nowrap text-[.95rem]">
              <Icon name="CircleCheck" size={22} className="text-[#7DE0B4] shrink-0" /><span className="truncate">{toastMsg}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
