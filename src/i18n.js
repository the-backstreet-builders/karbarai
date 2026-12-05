/* One language at a time, never mixed. Bangla is the product language.
   English strings exist only behind the hidden toggle in the demo menu. */
const D = {
  brand: ["কারবার এআই", "KarbarAI"],
  greet: ["আসসালামু আলাইকুম", "Assalamu alaikum"],
  demo: ["নমুনা ডেটা", "Demo data"],
  close: ["বন্ধ করুন", "Close"], back: ["ফিরে যান", "Back"], more: ["আরও", "More"],
  "nav.desk": ["হিসাব", "Desk"], "nav.stock": ["মাল", "Stock"], "nav.restock": ["কেনাকাটা", "Restock"], "nav.baki": ["বাকি", "Baki"],

  offline: ["অফলাইনে {n}টি এন্ট্রি সেভ আছে। নেট এলে নিজে থেকে জমা হবে।", "Offline: {n} entries saved. They sync when the net is back."],
  synced: ["সব এন্ট্রি জমা হয়েছে", "All entries synced"],

  /* home */
  "h.profit": ["আজকের লাভ", "Today's profit"],
  "h.sales": ["বিক্রি", "Sales"], "h.cash": ["নগদ", "Cash"], "h.baki": ["বাকি", "Baki"],
  "h.vsY": ["গতকালের চেয়ে {p}% বেশি", "{p}% above yesterday"],
  "mic.tap": ["চাপ দিয়ে বাংলায় বলুন", "Tap and speak in Bangla"], "mic.listen": ["শুনছি…", "Listening…"],
  "mic.try": ["এভাবে বলে দেখুন", "Try saying"],
  "h.alerts": ["{n}টি মাল প্রায় শেষ, {m}টির মেয়াদ কাছে", "{n} items nearly out, {m} near expiry"],
  "h.quick": ["দ্রুত লিখুন", "Quick entry"], "h.quickSub": ["কথা না বলে ছবিতে চাপ দিন", "Tap a picture, no talking needed"],
  "h.recent": ["আজকের লেনদেন", "Today's entries"],
  "sum.title": ["দিনের হিসাব শুনুন", "Hear today's summary"], "sum.sub": ["২০ সেকেন্ডে বাংলায় শুনুন", "A 20-second briefing"],
  "sum.play": ["শুনুন", "Listen"], "sum.pause": ["থামুন", "Pause"],

  /* confirm */
  "c.title": ["হিসাব ঠিক আছে?", "Is this right?"],
  "b.sale": ["বিক্রি", "Sale"], "b.baki": ["বাকি বিক্রি", "Sale on baki"], "b.restock": ["মাল তোলা", "Stock-in"], "b.pay": ["বাকি জমা", "Baki payment"],
  "pay.cash": ["নগদ", "Cash"], "pay.baki": ["বাকি: {c}", "On baki: {c}"], "pay.from": ["{c} জমা দিলেন", "Paid by {c}"],
  ok: ["ঠিক আছে", "Confirm"], edit: ["ঠিক করুন", "Edit"], cancel: ["বাতিল", "Cancel"], save: ["সেভ করুন", "Save"],
  total: ["মোট", "Total"], saved: ["হিসাব লেখা হয়েছে", "Entry saved"],
  "qt.qty": ["কতটি?", "How many?"], "qt.pay": ["কীভাবে নিলেন?", "Paid how?"], "qt.who": ["কার নামে?", "Whose name?"],
  walkin: ["নগদ ক্রেতা", "Walk-in customer"], bakiPaid: ["বাকি পরিশোধ", "Baki payment"], bakiKhata: ["খাতা থেকে বাকি", "Baki from khata"],

  /* stock */
  "f.all": ["সব", "All"], "f.low": ["প্রায় শেষ", "Running low"], "f.exp": ["মেয়াদ কাছে", "Near expiry"], "f.dead": ["পড়ে থাকা", "Slow movers"], "f.top": ["সেরা লাভ", "Top profit"],
  "wc.total": ["দোকানের মোট মাল", "Stock on shelves"], "wc.slow": ["আটকে থাকা টাকা", "Cash stuck in slow items"],
  p100: ["প্রতি ৳\u00A0১০০-এ লাভ ৳\u00A0{v}", "Profit ৳\u00A0{v} per ৳\u00A0100"], stockQ: ["মজুদ {q} {u}", "In stock {q} {u}"],
  "d.out": ["প্রায় {d} দিনে শেষ", "Runs out in about {d} days"], "d.ok": ["{d} দিন চলবে", "Lasts {d} days"],
  fefo: ["{q}টির মেয়াদ আছে মাত্র {d} দিন। আগে এগুলো বিক্রি করুন।", "{q} units have only {d} days left. Sell these first."],
  "dead.t": ["{d} দিন ধরে বিক্রি কম। {m} আটকে আছে।", "Slow for {d} days. {m} is tied up."],
  "dead.tip": ["কম্বো অফার দিন, অথবা ১০% ছাড়ে বেচে {m} নগদ তুলুন।", "Run a combo offer, or clear at 10% off to free up {m} cash."],
  "offer.btn": ["কম্বো অফার চালু করুন", "Start combo offer"], "offer.on": ["অফার চলছে", "Offer running"], empty: ["এই তালিকায় কিছু নেই", "Nothing in this list"],

  /* restock */
  "r.title": ["আজ হাতে নগদ কত?", "Cash in hand today?"], "r.items": ["কয়টি পণ্য", "Items"], "r.cost": ["মোট খরচ", "Total cost"],
  "r.profit": ["৭ দিনে লাভ হবে", "Profit in 7 days"], "r.saved": ["বিক্রি হারানো বাঁচবে", "Lost sales avoided"], "r.left": ["হাতে থাকবে", "Cash left"],
  "s.normal": ["সাধারণ", "Regular"], "s.ramadan": ["রমজান ও ঈদ", "Ramadan & Eid"], "s.monsoon": ["বর্ষা", "Monsoon"], "s.lift": ["+{p}%", "+{p}%"],
  "r.season": ["মৌসুম অনুযায়ী দেখুন", "See by season"],
  "why.urgent": ["{d} দিনে শেষ হবে। রোজ বিক্রি {r} {u}।", "Runs out in {d} days. Daily sales {r} {u}."],
  "why.hike": ["পাইকারি দাম প্রায় {p}% বাড়বে। এখন কিনলে {m} বেশি লাভ।", "Wholesale price may rise ~{p}%. Buying now earns {m} extra."],
  "why.cap": ["মেয়াদ {s} দিন, তাই {u}টির বেশি নেওয়া হয়নি।", "Shelf life is {s} days, so capped at {u}."],
  "why.profit": ["দোকানের সবচেয়ে লাভের পণ্য। প্রতিটিতে {m}।", "Your top profit item. {m} each."],
  "why.season": ["শুক্র-শনিবার বিক্রি {p}% বেশি।", "Weekend sales are {p}% higher."],
  plus: ["+{m} লাভ", "+{m} profit"], none: ["কিছু বাছা নেই", "Nothing picked"],
  "o.btn": ["হোয়াটসঅ্যাপে অর্ডার পাঠান", "Send order on WhatsApp"], "o.title": ["অর্ডার দেখে নিন", "Check the order"],
  "o.copy": ["কপি করুন", "Copy"], "o.send": ["পাঠান", "Send"], "o.copied": ["কপি হয়েছে", "Copied"], "o.sent": ["অর্ডার পাঠানো হয়েছে", "Order sent"],
  "o.hello": ["আসসালামু আলাইকুম, {s}-এর আজকের অর্ডার:", "Assalamu alaikum, today's order from {s}:"],
  "o.bye": ["কাল সকালে পাঠালে ভালো হয়। ধন্যবাদ।", "Please deliver tomorrow morning. Thank you."],

  /* baki */
  "bk.owed": ["মোট পাবেন", "Total to collect"], "bk.cust": ["{n} জনের কাছে", "from {n} people"], "bk.over": ["৩০ দিনের বেশি পুরনো", "Older than 30 days"], "bk.risky": ["{n} জন", "{n} people"],
  "bk.days": ["{d} দিন হয়ে গেছে", "{d} days overdue"], "risk.high": ["ঝুঁকি বেশি", "High risk"], "risk.medium": ["একটু সতর্ক", "Be careful"], "risk.low": ["নিয়মিত", "Regular"],
  "bk.collect": ["জমা নিন", "Take pay"], "bk.nudge": ["বিনয়ী তাগাদা", "Polite nudge"], "bk.pay": ["কত টাকা জমা?", "Amount paid?"], "bk.full": ["পুরো বাকি", "Full balance"],
  "bk.mark": ["পাঠানো হয়েছে", "Mark as sent"], "bk.sent": ["তাগাদা পাঠানো হয়েছে", "Reminder sent"], "bk.paid": ["টাকা জমা হয়েছে", "Payment recorded"],
  "bk.msg": ["আসসালামু আলাইকুম {c}, আপনার দোকানের বাকি {m}। সুবিধামতো এই সপ্তাহে দিলে মাল তুলতে খুব উপকার হতো। ধন্যবাদ। {s}", "Assalamu alaikum {c}, your balance at our shop is {m}. If you can pay this week, it will really help us restock. Thank you. {s}"],

  /* more menu + pages */
  "m.title": ["আরও কাজ", "More tools"],
  "m.khata": ["খাতার ছবি", "Khata photo"], "m.sheet": ["শীট ডাউনলোড", "Download sheet"], "m.score": ["রিপোর্ট ও স্কোরকার্ড", "Report & scorecard"],
  "m.cal": ["ঈদ-রমজান পরিকল্পনা", "Eid, Ramadan & monsoon"], "m.pass": ["ঋণ যোগ্যতা", "Loan readiness"], "m.dist": ["ডিস্ট্রিবিউটর ভিউ", "Distributor view"], "m.demo": ["ডেমো সেটিং", "Demo settings"],
  "m.big": ["অক্ষর বড় করুন", "Bigger text"],
  "kh.title": ["পুরনো খাতা থেকে লেখা", "Import from old khata"], "kh.hint": ["খাতার পাতার ছবি তুললেই হিসাব উঠে যাবে।", "Snap a page and the records come in."],
  "kh.sample": ["নমুনা খাতার ছবি দিয়ে দেখুন", "Try a sample khata photo"], "kh.scanning": ["পড়ছি…", "Reading…"],
  "kh.import": ["সবগুলো যোগ করুন ({n}টি)", "Add all {n} rows"],
  "kh.review": ["একবার দেখুন", "Please check"], "kh.sure": ["{p}% নিশ্চিত", "{p}% sure"], "kh.done": ["{n}টি লাইন যোগ হয়েছে", "{n} rows added"], "kh.in": ["খাতায় যোগ হয়েছে", "Added to books"],
  "sh.title": ["আজকের শীট", "Today's sheet"], csv: ["শীট ডাউনলোড করুন", "Download sheet"], "csv.done": ["শীট নামানো হয়েছে", "Sheet downloaded"],
  "csv.h": [["তারিখ", "ধরন", "কার সাথে", "পণ্য", "টাকা", "নগদ বা বাকি", "লাভ"], ["date", "type", "customer", "items", "amount_bdt", "payment", "profit_bdt"]],
  "sc.title": ["স্মার্ট পূর্বাভাস বনাম আন্দাজ", "Smart forecast vs guesswork"], "sc.naive": ["আন্দাজে কেনা", "Usual guess"], "sc.acc": ["পূর্বাভাস কতটা ঠিক", "Forecast accuracy"],
  "sc.out": ["সপ্তাহে {n}বার মাল শেষ", "{n} stock-outs a week"], "sc.spoil": ["মাসে নষ্ট {m}", "{m} spoiled a month"], "sc.save": ["মাসে বাঁচবে {m}", "Saves {m} a month"],
  "sc.note": ["৬০ দিনের নমুনা ডেটায় মিলিয়ে দেখা। আসল হিসাব পরের ধাপে আসবে।", "Checked on 60 days of sample data. The live model comes in the next phase."],
  "ps.title": ["ঋণ যোগ্যতা", "Loan readiness"], "ps.consent": ["ব্যাংক বা এনজিওকে দেখতে দিন", "Let a bank or NGO see this"], "ps.own": ["আপনার তথ্য আপনারই থাকে", "Your data stays yours"],
  "ps.score": ["যোগ্যতার স্কোর", "Readiness score"], "ps.good": ["ভালো, ছোট ঋণের উপযোগী", "Good, suited to a small loan"],
  "ps.avg": ["রোজ গড় বিক্রি", "Average daily sales"], "ps.log": ["কত দিন লিখেছেন", "Days logged"], "ps.coll": ["বাকি আদায়", "Baki recovery"], "ps.turn": ["মাল কত দিনে বিক্রি", "Stock turnover"],
  "ps.days": ["{a}/৩০ দিন", "{a}/30 days"], "ps.d": ["{d} দিন", "{d} days"], "ps.prev": ["রিপোর্ট দেখুন", "Preview report"], "ps.lock": ["অনুমতি দিলে রিপোর্ট দেখা যাবে", "Turn on consent to preview the report"],

  /* demo menu */
  "dm.title": ["ডেমো সেটিং", "Demo settings"], "dm.sub": ["বিচারকদের জন্য ছোট কিছু সুবিধা", "Small helpers for judges"],
  "dm.net": ["নেট নেই ধরে দেখুন", "Pretend the net is off"], "dm.netSub": ["এন্ট্রি জমে থাকবে, নেট এলে জমা হবে", "Entries queue up and sync later"],
  "dm.reset": ["শুরু থেকে আবার", "Start over"], "dm.lang": ["ইংরেজিতে দেখুন", "View in English"], "dm.langSub": ["শুধু বিচারকদের জন্য", "For judges only"],
  "dm.walk": ["চার ধাপে ঘুরে দেখুন", "Four quick steps"], "dm.reset.done": ["ডেমো নতুন করে শুরু হয়েছে", "Demo reset"],
  "w.1": ["কথা বলে বিক্রি লিখুন", "Log a sale by voice"], "w.2": ["টাকা অনুযায়ী কেনাকাটা", "Restock by cash in hand"], "w.3": ["বাকি জমা নিন", "Collect baki"], "w.4": ["ডিস্ট্রিবিউটর ভ্যান লোড", "Distributor van load"],

  /* distributor */
  "ds.risk": ["৪৮ ঘণ্টায় মাল শেষ হতে পারে", "May run out in 48 h"], "ds.auto": ["আজকের অর্ডার", "Orders today"], "ds.exp": ["মেয়াদ-ফেরত কমেছে", "Expiry returns down"],
  "ds.shops": ["{n}টি দোকান", "{n} shops"], "ds.conn": ["{n}টি দোকান যুক্ত", "{n} connected shops"], "ds.list": ["কোন দোকানে আগে যেতে হবে", "Which shop to visit first"],
  "ds.priv": ["শুধু কত জরুরি তা দেখা যায়। দোকানের লাভ বা বিক্রি দেখা যায় না।", "Only urgency is shown. Shop profit and sales stay private."],
  "ds.van": ["আজকের ভ্যান লোড", "Today's van load"], "ds.go": ["ভ্যান পাঠানো নিশ্চিত করুন", "Confirm dispatch"], "ds.done": ["ভ্যান পাঠানো নিশ্চিত হয়েছে", "Dispatch confirmed"],
  "ds.back": ["দোকানদারের ভিউতে ফিরুন", "Back to shopkeeper view"], "ds.heat": ["এলাকা অনুযায়ী জরুরি অবস্থা", "Urgency by area"],
  "u.high": ["জরুরি, {h} ঘণ্টা", "Urgent, {h} h"], "u.medium": ["মাঝারি, {h} ঘণ্টা", "Soon, {h} h"], "u.low": ["স্বাভাবিক, {h} ঘণ্টা", "Normal, {h} h"],

  /* daily summary lines */
  "sum.l1": ["আজ আপনার আনুমানিক লাভ {p} টাকা।", "Your estimated profit today is {p} taka."],
  "sum.l2": ["সবচেয়ে বেশি লাভ হয়েছে {top} থেকে।", "The top earner was {top}."],
  "sum.l3": ["কাল সকালে সবার আগে সয়াবিন তেল তুলুন, স্টক প্রায় শেষ।", "Tomorrow morning, restock soybean oil first. It is almost out."]
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const toBnDigits = (s) => String(s).replace(/\d/g, (d) => BN_DIGITS[+d]);

/* Pure Bangla time with authentic Bangladeshi day-period words (zero English AM/PM) */
export function formatBnTime(d = new Date()) {
  const h24 = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const period =
    h24 >= 4 && h24 < 6 ? "ভোর"
    : h24 >= 6 && h24 < 12 ? "সকাল"
    : h24 >= 12 && h24 < 15 ? "দুপুর"
    : h24 >= 15 && h24 < 18 ? "বিকেল"
    : h24 >= 18 && h24 < 20 ? "সন্ধ্যা"
    : "রাত";
  const h12 = String(h24 % 12 || 12).padStart(2, "0");
  return `${period} ${toBnDigits(h12)}:${toBnDigits(m)}`;
}

export function formatBnDate(d = new Date()) {
  const iso = d.toISOString().slice(0, 10);
  return toBnDigits(iso);
}

export const makeI18n = (lang) => {
  const i = lang === "bn" ? 0 : 1;
  const locale = lang === "bn" ? "bn-BD" : "en-IN";
  const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const n = (v) => nf.format(v);
  const t = (k, v = {}) => {
    const e = D[k]; if (!e) return k;
    const s = e[i];
    return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "") : s;
  };
  const L = (o) => (o ? o[lang] : "");
  /* Non-breaking space keeps ৳ glued to digits so currency amounts never split across lines */
  const tk = (v) => "৳\u00A0" + n(Math.round(v));
  return { lang, t, n, L, tk, locale };
};
