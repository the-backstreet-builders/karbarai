/* ==========================================================================
   কারবার এআই: Round 1 static prototype data.
   100% client-side placeholder data. No backend, no database, no API calls.
   All figures are ILLUSTRATIVE demonstration data for "হাজী করিম স্টোর".
   Every user-facing string is { bn, en }. Bangla is the product language;
   English exists only behind the hidden toggle in the demo menu.
   ========================================================================== */
const t = (bn, en) => ({ bn, en });

export const DB = {
  shop: {
    name: t("হাজী করিম স্টোর", "Haji Karim Store"),
    area: t("রামপুরা বাজার, ঢাকা", "Rampura Bazaar, Dhaka"),
    owner: t("হাজী সাহেব", "Haji sahib"),
    distributor: t("রহমান ট্রেডার্স", "Rahman Traders")
  },

  kpis: { salesToday: 8450, yesterdaySales: 7540, profitToday: 1280, cashToday: 6750, bakiGivenToday: 1700 },
  workingCapital: { total: 142500, slow: 4200 },

  /* type: sale | restock | baki_payment ; pay: cash | baki */
  voiceScenarios: [
    { id: "v-cash", type: "sale", pay: "cash", customer: null, icon: "Banknote", tone: "ok",
      label: t("নগদ বিক্রি", "Cash sale"),
      transcript: t("২ কেজি মিনিকেট চাল আর ১ লিটার রূপচাঁদা তেল বেচলাম, ক্যাশ পাইছি ৩৪০ টাকা।",
                    "Sold 2 kg Miniket rice and 1 litre Rupchanda oil, got 340 taka cash."),
      items: [{ sku: "rice-miniket", qty: 2, price: 75 }, { sku: "oil-rupchanda", qty: 1, price: 190 }] },
    { id: "v-baki", type: "sale", pay: "baki", customer: "cust-hasan", icon: "NotebookPen", tone: "bad",
      label: t("বাকি বিক্রি", "Sale on baki"),
      transcript: t("হাসান ভাই নিছে ২ হালি ডিম আর ১ প্যাকেট চা পাতা, ২০০ টাকা বাকি রাখছে।",
                    "Hasan bhai took 2 hali eggs and 1 packet of tea, 200 taka on baki."),
      items: [{ sku: "egg-farm", qty: 8, price: 12.5 }, { sku: "tea-ispahani", qty: 1, price: 100 }] },
    { id: "v-collect", type: "baki_payment", pay: "cash", customer: "cust-rafiq", amount: 500, icon: "HandCoins", tone: "ok",
      label: t("বাকি আদায়", "Baki repayment"),
      transcript: t("রফিক মিয়া আগের বাকি থেকে ৫০০ টাকা জমা দিছে।", "Rafiq Miah paid 500 taka against his old baki."),
      items: [] },
    { id: "v-stockin", type: "restock", pay: "cash", customer: null, icon: "Truck", tone: "info",
      label: t("পাইকারি মাল তোলা", "Stock-in from wholesaler"),
      transcript: t("আড়ত থেকে ৫০ কেজি মিনিকেট চালের ১ বস্তা কিনলাম ৩১০০ টাকায় আর ১২ পিস লাক্স সাবান নিলাম।",
                    "Bought a 50 kg sack of Miniket rice for 3,100 taka and 12 pieces of Lux soap."),
      items: [{ sku: "rice-miniket", qty: 50, price: 62 }, { sku: "soap-lux", qty: 12, price: 45 }] }
  ],

  quickTap: [
    { sku: "rice-miniket", icon: "Wheat", name: t("চাল", "Rice"), unit: t("১ কেজি", "1 kg"), qty: 1, price: 75 },
    { sku: "oil-rupchanda", icon: "Droplets", name: t("তেল", "Oil"), unit: t("১ লিটার", "1 L"), qty: 1, price: 190 },
    { sku: "egg-farm", icon: "Egg", name: t("ডিম", "Eggs"), unit: t("১ হালি", "4 pcs"), qty: 4, price: 12.5 },
    { sku: "sugar-loose", icon: "Candy", name: t("চিনি", "Sugar"), unit: t("১ কেজি", "1 kg"), qty: 1, price: 135 },
    { sku: "lentil-masoor", icon: "Soup", name: t("ডাল", "Lentils"), unit: t("১ কেজি", "1 kg"), qty: 1, price: 140 },
    { sku: "soap-lux", icon: "Sparkles", name: t("সাবান", "Soap"), unit: t("১ পিস", "1 pc"), qty: 1, price: 55 },
    { sku: "tea-ispahani", icon: "Coffee", name: t("চা-পাতা", "Tea"), unit: t("১ প্যাক", "1 pack"), qty: 1, price: 100 },
    { sku: "biscuit-olympic", icon: "Cookie", name: t("বিস্কুট", "Biscuit"), unit: t("১ প্যাক", "1 pack"), qty: 1, price: 30 }
  ],

  /* fefo = oldest batch to sell first; dead = slow-moving stock */
  inventory: [
    { sku: "oil-rupchanda", name: t("রূপচাঁদা সয়াবিন তেল (১ লি.)", "Rupchanda Soybean Oil 1L"), cat: t("ভোজ্যতেল", "Edible oil"),
      stock: 4, max: 36, unit: t("বোতল", "bottle"), buy: 170, sell: 190, demand: 3.2, hike: 6 },
    { sku: "rice-miniket", name: t("মিনিকেট চাল (খোলা)", "Miniket Rice (loose)"), cat: t("চাল ও শস্য", "Rice & grain"),
      stock: 16, max: 100, unit: t("কেজি", "kg"), buy: 62, sell: 75, demand: 9.5 },
    { sku: "milk-aarong", name: t("আড়ং ইউএইচটি দুধ (৫০০ মিলি)", "Aarong UHT Milk 500ml"), cat: t("দুগ্ধজাত", "Dairy"),
      stock: 9, max: 24, unit: t("প্যাক", "pack"), buy: 48, sell: 58, demand: 2.5, fefo: { qty: 6, days: 5 } },
    { sku: "biscuit-olympic", name: t("অলিম্পিক প্রিমিয়াম বিস্কুট", "Olympic Premium Biscuit"), cat: t("স্ন্যাকস", "Snacks"),
      stock: 42, max: 50, unit: t("প্যাক", "pack"), buy: 23, sell: 30, demand: 0.4, idle: 19, dead: true, fefo: { qty: 42, days: 11 } },
    { sku: "sugar-loose", name: t("সাদা চিনি", "Refined white sugar"), cat: t("নিত্যপণ্য", "Staples"),
      stock: 7, max: 50, unit: t("কেজি", "kg"), buy: 120, sell: 135, demand: 4.1 },
    { sku: "lentil-masoor", name: t("দেশি মসুর ডাল", "Red lentils (masoor)"), cat: t("ডাল", "Lentils"),
      stock: 6, max: 40, unit: t("কেজি", "kg"), buy: 124, sell: 140, demand: 3.0 },
    { sku: "egg-farm", name: t("ফার্মের লাল ডিম", "Farm eggs"), cat: t("কাঁচাবাজার", "Fresh"),
      stock: 18, max: 120, unit: t("পিস", "pcs"), buy: 10.5, sell: 12.5, demand: 24, fefo: { qty: 18, days: 6 } },
    { sku: "soap-lux", name: t("লাক্স সাবান (৭৫ গ্রা.)", "Lux soap 75g"), cat: t("টয়লেট্রিজ", "Toiletries"),
      stock: 28, max: 48, unit: t("পিস", "pc"), buy: 45, sell: 55, demand: 2.2 },
    { sku: "tea-ispahani", name: t("ইস্পাহানি চা (২০০ গ্রা.)", "Ispahani tea 200g"), cat: t("পানীয়", "Beverages"),
      stock: 14, max: 30, unit: t("প্যাক", "pack"), buy: 86, sell: 100, demand: 1.8 },
    { sku: "juice-frutika", name: t("ফ্রুটিকা আম জুস (২৫০ মিলি)", "Frutika Mango Juice 250ml"), cat: t("পানীয়", "Beverages"),
      stock: 22, max: 24, unit: t("বোতল", "bottle"), buy: 22, sell: 30, demand: 0.3, idle: 22, dead: true, fefo: { qty: 22, days: 14 } }
  ],

  /* Restock candidates. A client-side profit-per-taka basket runs over these. */
  restock: [
    { sku: "egg-farm", pack: t("ফার্মের লাল ডিম (১ কেস = ৩০ পিস)", "Farm eggs (1 case = 30 pcs)"), unit: t("কেস", "case"),
      cost: 315, profit: 60, maxUnits: 3, saved: 400, reasons: [{ k: "urgent" }, { k: "cap", units: 3, shelf: 6 }] },
    { sku: "oil-rupchanda", pack: t("রূপচাঁদা সয়াবিন তেল (১ লি. × ১২)", "Rupchanda Soybean Oil (1 L × 12)"), unit: t("কার্টন", "carton"),
      cost: 2040, profit: 340, maxUnits: 2, saved: 150, reasons: [{ k: "urgent" }, { k: "hike", pct: 6, extra: 100 }] },
    { sku: "sugar-loose", pack: t("সাদা চিনি (১০ কেজি প্যাক)", "White sugar (10 kg pack)"), unit: t("প্যাক", "pack"),
      cost: 1200, profit: 150, maxUnits: 3, saved: 350, reasons: [{ k: "urgent" }, { k: "season", pct: 25 }] },
    { sku: "lentil-masoor", pack: t("দেশি মসুর ডাল (১০ কেজি প্যাক)", "Red lentils (10 kg pack)"), unit: t("প্যাক", "pack"),
      cost: 1240, profit: 160, maxUnits: 2, saved: 200, reasons: [{ k: "urgent" }] },
    { sku: "rice-miniket", pack: t("মিনিকেট চাল (৫০ কেজি বস্তা)", "Miniket rice (50 kg sack)"), unit: t("বস্তা", "sack"),
      cost: 3100, profit: 650, maxUnits: 2, saved: 300, reasons: [{ k: "urgent" }, { k: "profit", top: 650 }] },
    { sku: "milk-aarong", pack: t("আড়ং দুধ ৫০০ মিলি (১২ প্যাক)", "Aarong milk 500 ml (12 packs)"), unit: t("ট্রে", "tray"),
      cost: 576, profit: 120, maxUnits: 1, saved: 100, reasons: [{ k: "cap", units: 1, shelf: 5 }] }
  ],

  /* risk: high | medium | low */
  baki: [
    { id: "cust-hasan", name: t("হাসান আলী", "Hasan Ali"), area: t("পাশের গলি (বাড়ি ১২)", "Next lane (house 12)"), amount: 4800, days: 38, risk: "high" },
    { id: "cust-kabir", name: t("কবির ভাই", "Kabir bhai"), area: t("বাজারের পেছনে", "Behind the bazaar"), amount: 2900, days: 33, risk: "high" },
    { id: "cust-salma", name: t("সালমা বেগম", "Salma Begum"), area: t("তৃতীয় তলা ফ্ল্যাট", "3rd floor flat"), amount: 2350, days: 26, risk: "medium" },
    { id: "cust-nur", name: t("নূরজাহান খালা", "Nurjahan khala"), area: t("মসজিদ গলি", "Mosque lane"), amount: 1820, days: 12, risk: "low" },
    { id: "cust-rafiq", name: t("রফিক মিয়া", "Rafiq Miah"), area: t("রিকশা গ্যারেজের মোড়", "Rickshaw garage corner"), amount: 1450, days: 7, risk: "low" },
    { id: "cust-jamal", name: t("জামাল হোসেন", "Jamal Hossain"), area: t("চায়ের দোকান সংলগ্ন", "Beside the tea stall"), amount: 980, days: 4, risk: "low" },
    { id: "cust-monir", name: t("মনির সাহেব", "Monir sahib"), area: t("বাজারের মোড়", "Bazaar corner"), amount: 0, days: 0, risk: "low" }
  ],

  /* Handwritten khata scan rows; conf < 80 needs a quick human check */
  khataRows: [
    { sku: "rice-miniket", kind: "restock", label: t("চাল", "Rice"), qty: 10, unit: t("কেজি", "kg"), price: 62, conf: 98 },
    { sku: "lentil-masoor", kind: "restock", label: t("মসুর ডাল", "Red lentils"), qty: 10, unit: t("কেজি", "kg"), price: 124, conf: 96 },
    { sku: "tea-ispahani", kind: "restock", label: t("চা-পাতা", "Tea"), qty: 6, unit: t("প্যাক", "pack"), price: 86, conf: 95 },
    { sku: "soap-lux", kind: "restock", label: t("লাক্স সাবান", "Lux soap"), qty: 12, unit: t("পিস", "pc"), price: 45, conf: 94 },
    { sku: "sugar-loose", kind: "restock", label: t("চিনি", "Sugar"), qty: 10, unit: t("কেজি", "kg"), price: 120, conf: 92 },
    { kind: "baki", label: t("বাকি: মনির সাহেব", "Baki: Monir sahib"), customer: t("মনির সাহেব", "Monir sahib"), amount: 450, conf: 76 }
  ],

  seasons: {
    normal: {
      title: t("সাধারণ সপ্তাহ", "Regular week"),
      summary: t("বৃহস্পতি বিকেল ও শুক্র সকালে তেল, চাল, ডিমের বিক্রি বাড়ে।", "Oil, rice and eggs sell more on Thursday evening and Friday morning."),
      items: [
        { name: t("মিনিকেট চাল", "Miniket rice"), lift: 28, tip: t("বৃহস্পতি সকালেই বস্তা নিন", "Get the sack by Thursday morning") },
        { name: t("ফার্মের ডিম", "Farm eggs"), lift: 35, tip: t("মেয়াদ কম, ৩ কেসের বেশি নয়", "Short shelf life, max 3 cases") },
        { name: t("মসুর ডাল", "Red lentils"), lift: 22, tip: t("তেলের সাথে কম্বো ভালো চলে", "Sells well as an oil combo") }
      ]
    },
    ramadan: {
      title: t("রমজান ও ঈদ (আগামী ১৫ দিন)", "Ramadan and Eid (next 15 days)"),
      summary: t("ছোলা, চিনি ও তেলের চাহিদা দ্রুত বাড়বে।", "Chickpea, sugar and oil demand will climb fast."),
      items: [
        { name: t("ছোলা ও খেজুর", "Chickpeas and dates"), lift: 210, tip: t("১০ দিন আগে পাইকারি রেটে তুলুন", "Stock 10 days ahead at wholesale rate") },
        { name: t("সাদা চিনি", "White sugar"), lift: 130, tip: t("২ বস্তা লক্ষ্য রাখুন", "Aim for 2 sacks") },
        { name: t("সয়াবিন তেল", "Soybean oil"), lift: 95, tip: t("সরবরাহ দেরি হতে পারে, আগে অর্ডার দিন", "Supply may lag, order early") }
      ]
    },
    monsoon: {
      title: t("বর্ষা ও জলাবদ্ধতা", "Monsoon and waterlogging"),
      summary: t("ভ্যান ২ দিন দেরি হতে পারে। শুকনা খাবার ও মোমবাতি আগে তুলুন।", "Vans may run 2 days late. Stock dry snacks and candles early."),
      items: [
        { name: t("মুড়ি ও শুকনা বিস্কুট", "Puffed rice and dry biscuits"), lift: 70, tip: t("বৃষ্টিতে ক্রেতা কাছের দোকানে কেনে", "Customers buy from the nearest shop in rain") },
        { name: t("মোমবাতি ও কয়েল", "Candles and coils"), lift: 115, tip: t("লোডশেডিংয়ে দ্রুত শেষ হয়", "Sells out fast in power cuts") },
        { name: t("ওরস্যালাইন ও চা", "ORS and tea"), lift: 65, tip: t("অর্ডার ১ দিন আগে দিন", "Order 1 day earlier") }
      ]
    }
  },

  scorecard: { naive: { accuracy: 64, stockouts: 4, spoilage: 2800 }, karbar: { accuracy: 86, stockouts: 1, spoilage: 950 } },
  passport: { score: 78, avgDaily: 9200, loggedDays: 27, collectionRate: 84, turnoverDays: 12 },

  distributor: {
    name: t("রহমান ট্রেডার্স", "Rahman Traders"),
    zone: t("রামপুরা-বাড্ডা জোন", "Rampura-Badda zone"),
    connected: 24, stockoutRisk: 9, autoOrders: 112400, expiryDrop: 42,
    shops: [
      { shop: t("হাজী করিম স্টোর", "Haji Karim Store"), zone: t("রামপুরা বাজার", "Rampura Bazaar"), urgency: "high", hours: 24, value: 4850,
        need: t("তেল ১ কার্টন, ডিম ২ কেস, চিনি ১০ কেজি", "Oil 1 carton, eggs 2 cases, sugar 10 kg") },
      { shop: t("মায়ের দোয়া জেনারেল", "Mayer Dua General"), zone: t("বনশ্রী সি-ব্লক", "Banasree C-Block"), urgency: "high", hours: 24, value: 7820,
        need: t("মিনিকেট চাল ২ বস্তা, লাক্স সাবান ৩ ডজন", "Miniket rice 2 sacks, Lux soap 3 dozen") },
      { shop: t("বিসমিল্লাহ ভ্যারাইটি", "Bismillah Variety"), zone: t("মধ্য বাড্ডা", "Middle Badda"), urgency: "medium", hours: 48, value: 3510,
        need: t("মসুর ডাল ২০ কেজি, চা ১২ প্যাক", "Red lentils 20 kg, tea 12 packs") },
      { shop: t("আলিফ স্টোর", "Alif Store"), zone: t("মেরুল বাড্ডা", "Merul Badda"), urgency: "low", hours: 72, value: 2640,
        need: t("বিস্কুট ও ডিটারজেন্ট (সাপ্তাহিক)", "Biscuits and detergent (weekly)") }
    ],
    vanLoad: [
      { item: t("সয়াবিন তেল", "Soybean oil"), qty: t("১৮ কার্টন", "18 cartons") },
      { item: t("মিনিকেট চাল", "Miniket rice"), qty: t("১২ বস্তা", "12 sacks") },
      { item: t("মসুর ডাল", "Red lentils"), qty: t("৮০ কেজি", "80 kg") },
      { item: t("ফার্মের ডিম", "Farm eggs"), qty: t("২৫ কেস", "25 cases") }
    ]
  },

  transactions: [
    { id: "tx-1", time: t("সকাল ০৯:১৫", "09:15 am"), type: "sale", pay: "cash", who: t("নগদ ক্রেতা", "Walk-in customer"),
      summary: t("মিনিকেট চাল ৩ কেজি, ডিম ১ হালি", "Miniket rice 3 kg, eggs 1 hali"), amount: 275, profit: 47 },
    { id: "tx-2", time: t("দুপুর ১২:৩০", "12:30 pm"), type: "sale", pay: "baki", who: t("সালমা বেগম", "Salma Begum"),
      summary: t("সয়াবিন তেল ২ লি., চিনি ১ কেজি", "Soybean oil 2 L, sugar 1 kg"), amount: 515, profit: 55 },
    { id: "tx-3", time: t("বিকেল ০৪:১০", "04:10 pm"), type: "baki_payment", pay: "cash", who: t("জামাল হোসেন", "Jamal Hossain"),
      summary: t("আগের বাকি পরিশোধ", "Paid earlier baki"), amount: 400, profit: 0 }
  ]
};
