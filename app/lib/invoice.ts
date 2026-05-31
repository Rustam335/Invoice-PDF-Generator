import type { InvoiceData, LineItem } from "./types";

export const STORAGE_KEY = "invoicely-draft-v1";

export function createId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function emptyItem(): LineItem {
  return { id: createId(), description: "", quantity: 1, unitPrice: 0 };
}

function isoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function defaultInvoice(): InvoiceData {
  return {
    senderName: "Northwind Studio",
    senderAddress: "Jl. Sudirman No. 24\nJakarta 10220, Indonesia",
    senderEmail: "hello@northwind.studio",
    senderPhone: "+62 812 3456 7890",

    clientName: "Acme Corporation",
    clientAddress: "1200 Market Street\nSan Francisco, CA 94103",

    invoiceNumber: "INV-2026-001",
    issueDate: isoDate(0),
    dueDate: isoDate(14),

    items: [
      { id: createId(), description: "UI/UX design — landing page", quantity: 1, unitPrice: 1200 },
      { id: createId(), description: "Frontend development", quantity: 24, unitPrice: 75 },
      { id: createId(), description: "Brand asset pack", quantity: 1, unitPrice: 350 },
    ],

    currency: "USD",
    taxRate: 11,
    discount: 100,

    notes:
      "Payment due within 14 days. Please make transfers to the bank account on file. Thank you for your business!",
  };
}

export interface InvoiceTotals {
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
}

export function lineTotal(item: LineItem): number {
  const qty = Number.isFinite(item.quantity) ? item.quantity : 0;
  const price = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
  return qty * price;
}

export function computeTotals(data: InvoiceData): InvoiceTotals {
  const subtotal = data.items.reduce((sum, item) => sum + lineTotal(item), 0);
  const discount = Math.min(Math.max(data.discount || 0, 0), subtotal);
  const taxable = Math.max(subtotal - discount, 0);
  const taxAmount = taxable * ((data.taxRate || 0) / 100);
  const total = taxable + taxAmount;
  return { subtotal, taxAmount, discount, total };
}

export function formatDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
