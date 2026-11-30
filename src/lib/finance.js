// Indicative car-finance maths (standard amortised loan). Prices in ₦ millions.
export function financePlan({ price, depositPct, months, annualRate }) {
  const deposit = price * (depositPct / 100);
  const loan = price - deposit;
  const r = annualRate / 100 / 12;
  const monthly = r === 0 ? loan / months : (loan * r) / (1 - Math.pow(1 + r, -months));
  return { deposit, loan, monthly, total: deposit + monthly * months };
}

// ₦ formatting for values in millions, e.g. 1.2345 → "₦1,234,500"
export const formatNaira = (millions) =>
  `₦${Math.round(millions * 1_000_000).toLocaleString('en-NG')}`;

export const FINANCE_DEFAULTS = { depositPct: 40, months: 12, annualRate: 24 };
