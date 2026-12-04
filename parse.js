/* Resibo receipt text parser — turns OCR text into merchant / date / total / category */
(function (root) {
  const CATS = ["Groceries", "Dining", "Transport", "Bills & Utilities", "Health", "Shopping", "Home", "Others"];
  const KEYS = [
    ["Dining", /jollibee|mcdo|mcdonald|chowking|greenwich|mang inasal|kfc|starbucks|coffee|caf[eé]|restaurant|resto|grill|kitchen|pizza|burger|bakery|bakeshop|tea|milk ?tea|food ?court|max'?s|shakey|yellow cab|army ?navy|bonchon|potato corner|dine ?in|take ?out/i],
    ["Groceries", /supermarket|grocery|groceries|puregold|savemore|save more|hypermarket|landmark|waltermart|walter mart|metro mart|7-?eleven|ministop|family ?mart|alfamart|lawson|uncle john|dali|market|mart\b|s&r|landers|shopwise|rustan'?s|robinsons supermarket/i],
    ["Health", /mercury|watsons|southstar|rose ?pharmacy|generika|tgp|the generics|pharma|drug|botika|clinic|hospital|medical|laborator|diagnostic|dental|optical/i],
    ["Transport", /petron|shell|caltex|seaoil|phoenix|cleanfuel|unioil|total ?energies|gasoline|diesel|fuel|grab|angkas|joyride|toll|easytrip|autosweep|parking|lrt|mrt|bus|taxi/i],
    ["Bills & Utilities", /meralco|maynilad|manila water|pldt|globe|smart|converge|sky ?cable|cignal|electric|water district|bayad|ecpay|internet|load\b/i],
    ["Home", /ace hardware|wilcon|handyman|true value|hardware|ikea|our home|mandaue foam|depot|furniture|home ?depot|lumber|electrical/i],
    ["Shopping", /\bsm\b|uniqlo|h&m|zara|penshoppe|bench|national bookstore|fully booked|department|dept|store|boutique|mall|shopee|lazada|miniso|daiso|japan home/i]
  ];

  // amount: 1,234.50 / 1 234.50 / 234.50 / 234,50 (OCR) — require 2 decimals
  const AMT = /(?:^|[^\d])((?:\d{1,3}(?:[,\s]\d{3})+|\d+)[.,]\s?\d{2})(?!\d)/g;
  const toNum = s => {
    s = s.replace(/\s/g, "");
    const last = s.slice(-3);
    const body = s.slice(0, -3).replace(/[.,]/g, "");
    return parseFloat(body + "." + last.slice(1));
  };
  const amountsIn = line => {
    const out = []; let m; AMT.lastIndex = 0;
    while ((m = AMT.exec(line))) out.push(toNum(m[1]));
    return out.filter(n => isFinite(n));
  };

  const TOTAL_RX = [
    /amount\s*due|total\s*amount\s*due|total\s*due/i,
    /grand\s*total/i,
    /total\s*amount|net\s*amount|amount\s*payable|total\s*sales?(?!\s*\(?vat)/i,
    /(^|[^a-z])total([^a-z]|$)/i
  ];
  const NOT_TOTAL = /sub\s*-?\s*total|total\s*(items?|qty|quantity|pcs|discount|savings|vat\b)|vatable|vat\s*(exempt|amount|sales)|zero.?rated|change|tender|cash\s*(paid|rec)|items?\s*sold|no\.?\s*of/i;
  const NOT_ANY = /change|tender|cash\s*(paid|rec|tend)|card\s*no|tin\b|acct|account|invoice\s*no|or\s*no|sn[#:]|min[#:]|ptu|accred|tel|phone|mobile|reg\s*no|permit/i;

  function findTotal(lines) {
    for (const rx of TOTAL_RX) {
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        if (!rx.test(l) || NOT_TOTAL.test(l)) continue;
        let a = amountsIn(l);
        if (!a.length && lines[i + 1]) a = amountsIn(lines[i + 1]);
        if (a.length) return a[a.length - 1];
      }
    }
    // fallback: biggest plausible amount not on a cash/change line
    let best = null;
    for (const l of lines) {
      if (NOT_ANY.test(l)) continue;
      for (const n of amountsIn(l)) if (n > 0 && n < 1e6 && (best === null || n > best)) best = n;
    }
    return best;
  }

  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  const p2 = n => String(n).padStart(2, "0");
  function okDate(y, m, d) {
    if (y < 100) y += 2000;
    if (m < 1 || m > 12 || d < 1 || d > 31 || y < 2000 || y > 2100) return null;
    return y + "-" + p2(m) + "-" + p2(d);
  }
  function findDate(text) {
    const t = text.replace(/[Oo](?=\d)|(?<=\d)[Oo]/g, "0");
    let m;
    if ((m = t.match(/\b(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})\b/))) { const r = okDate(+m[1], +m[2], +m[3]); if (r) return r; }
    if ((m = t.match(/\b(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})\b/))) {
      let a = +m[1], b = +m[2], y = +m[3];
      // PH receipts are month/day; swap only when the first part can't be a month
      const r = a > 12 ? okDate(y, b, a) : okDate(y, a, b); if (r) return r;
    }
    if ((m = t.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{2,4})\b/))) {
      const mo = MON[m[1].slice(0, 4).toLowerCase()] || MON[m[1].slice(0, 3).toLowerCase()]; if (mo) { const r = okDate(+m[3], mo, +m[2]); if (r) return r; }
    }
    if ((m = t.match(/\b(\d{1,2})[-\s]([A-Za-z]{3,9})[-\s,]+(\d{2,4})\b/))) {
      const mo = MON[m[2].slice(0, 3).toLowerCase()]; if (mo) { const r = okDate(+m[3], mo, +m[1]); if (r) return r; }
    }
    return null;
  }

  const SKIP_HEAD = /official\s*receipt|sales\s*invoice|receipt|invoice|vat\s*reg|non-?vat|\btin\b|\btel\b|phone|www\.|\.com|@|operated\s*by|owned\s*by|branch|street|\bst\.|ave|road|brgy|barangay|city|province|philippines|\d{3}-\d{3}|welcome|thank/i;
  function findMerchant(lines) {
    for (const l of lines.slice(0, 8)) {
      const letters = (l.match(/[A-Za-z]/g) || []).length;
      if (letters < 3 || letters / l.length < 0.5 || SKIP_HEAD.test(l)) continue;
      const clean = l.replace(/[^A-Za-z0-9&'.\- ]/g, "").replace(/\s+/g, " ").trim();
      if (clean.length < 3) continue;
      return clean.length > 40 ? clean.slice(0, 40) : clean;
    }
    return "";
  }

  function guessCategory(text) {
    for (const [c, rx] of KEYS) if (rx.test(text)) return c;
    return "Others";
  }

  function findTime(text) {
    const m = text.match(/\b([01]?\d|2[0-3])[:.]([0-5]\d)(?::[0-5]\d)?\s*([AaPp]\.?[Mm]\.?)?/);
    if (!m) return null;
    let h = +m[1]; const ap = (m[3] || "").toLowerCase();
    if (ap.startsWith("p") && h < 12) h += 12; if (ap.startsWith("a") && h === 12) h = 0;
    return h * 60 + +m[2];
  }
  function guessColumn(text, mins) {
    if (/easy\s*trip|autosweep|rfid|top.?up|reload/i.test(text)) return "rfid";
    if (/parking|toll|nlex|slex|skyway|cavitex|tplex|star\s*tollway|calax|mcx|expressway|plaza/i.test(text)) return "parking";
    if (/\bhotel|\binn\b|lodg|resort|pension|suites|\broom\b|check.?in|transient/i.test(text)) return "lodging";
    if (/petron|shell|caltex|seaoil|phoenix|cleanfuel|unioil|jetti|flying v|total ?energies|gasoline|diesel|unleaded|xcs|blaze|v-?power|liters?|ltrs?\b/i.test(text)) return "fuel";
    const food = KEYS[0][1].test(text) || /7-?eleven|ministop|family ?mart|alfamart|lawson|uncle john|bakery|meal|rice|drinks?|coke|water|kape|lugaw|carinderia|eatery|snack/i.test(text);
    if (food) {
      if (mins == null) return /7-?eleven|ministop|family ?mart|alfamart|lawson|bakery|snack/i.test(text) ? "snacks" : "lunch";
      return mins < 630 ? "breakfast" : mins < 870 ? "lunch" : mins < 1050 ? "snacks" : "dinner";
    }
    return "others";
  }

  function parseReceipt(text) {
    const lines = String(text || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const merchant = findMerchant(lines);
    return {
      merchant,
      date: findDate(lines.join("\n")),
      total: findTotal(lines),
      category: guessCategory(merchant + "\n" + lines.slice(0, 12).join("\n")),
      column: guessColumn(lines.join("\n"), findTime(lines.join("\n")))
    };
  }

  root.ResiboParse = { parseReceipt, CATS, amountsIn };
  if (typeof module !== "undefined") module.exports = root.ResiboParse;
})(typeof window !== "undefined" ? window : globalThis);
