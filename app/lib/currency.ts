import type { CurrencyCode } from "./types";

interface CurrencyMeta {
  code: CurrencyCode;
  label: string;
  symbol: string;
  locale: string;
  fractionDigits: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  IDR: { code: "IDR", label: "Indonesian Rupiah", symbol: "Rp", locale: "id-ID", fractionDigits: 0 },
  USD: { code: "USD", label: "US Dollar", symbol: "$", locale: "en-US", fractionDigits: 2 },
  EUR: { code: "EUR", label: "Euro", symbol: "€", locale: "de-DE", fractionDigits: 2 },
  GBP: { code: "GBP", label: "British Pound", symbol: "£", locale: "en-GB", fractionDigits: 2 },
  SGD: { code: "SGD", label: "Singapore Dollar", symbol: "S$", locale: "en-SG", fractionDigits: 2 },
};

export const CURRENCY_LIST = Object.values(CURRENCIES);

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const meta = CURRENCIES[currency];
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: meta.code,
    minimumFractionDigits: meta.fractionDigits,
    maximumFractionDigits: meta.fractionDigits,
  }).format(safe);
}
