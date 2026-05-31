export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export type CurrencyCode = "IDR" | "USD" | "EUR" | "GBP" | "SGD";

export interface InvoiceData {
  // Sender (your business)
  senderName: string;
  senderAddress: string;
  senderEmail: string;
  senderPhone: string;

  // Client
  clientName: string;
  clientAddress: string;

  // Metadata
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;

  // Items
  items: LineItem[];

  // Totals config
  currency: CurrencyCode;
  taxRate: number; // percentage
  discount: number; // flat amount in selected currency

  // Footer
  notes: string;
}
