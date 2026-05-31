"use client";

import type { InvoiceData, LineItem } from "../lib/types";
import { CURRENCY_LIST, formatCurrency } from "../lib/currency";
import { lineTotal } from "../lib/invoice";
import { Field, SectionCard, TextArea, TextInput } from "./ui";
import { PlusIcon, TrashIcon } from "./icons";

interface Props {
  invoice: InvoiceData;
  update: <K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => void;
  updateItem: (id: string, patch: Partial<LineItem>) => void;
  addItem: () => void;
  removeItem: (id: string) => void;
}

function numberOrZero(value: string): number {
  if (value === "") return 0;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export default function InvoiceForm({ invoice, update, updateItem, addItem, removeItem }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <SectionCard index="01" title="Your business" subtitle="Appears at the top of the invoice.">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Business name" className="sm:col-span-2">
            <TextInput
              value={invoice.senderName}
              onChange={(e) => update("senderName", e.target.value)}
              placeholder="Northwind Studio"
            />
          </Field>
          <Field label="Address" className="sm:col-span-2">
            <TextArea
              value={invoice.senderAddress}
              onChange={(e) => update("senderAddress", e.target.value)}
              placeholder="Street, City, Country"
            />
          </Field>
          <Field label="Email">
            <TextInput
              type="email"
              value={invoice.senderEmail}
              onChange={(e) => update("senderEmail", e.target.value)}
              placeholder="hello@business.com"
            />
          </Field>
          <Field label="Phone">
            <TextInput
              value={invoice.senderPhone}
              onChange={(e) => update("senderPhone", e.target.value)}
              placeholder="+62 812 0000 0000"
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard index="02" title="Bill to" subtitle="Who is this invoice for?">
        <div className="grid grid-cols-1 gap-5">
          <Field label="Client name">
            <TextInput
              value={invoice.clientName}
              onChange={(e) => update("clientName", e.target.value)}
              placeholder="Acme Corporation"
            />
          </Field>
          <Field label="Client address">
            <TextArea
              value={invoice.clientAddress}
              onChange={(e) => update("clientAddress", e.target.value)}
              placeholder="Street, City, Country"
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard index="03" title="Invoice details">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Field label="Invoice number">
            <TextInput
              value={invoice.invoiceNumber}
              onChange={(e) => update("invoiceNumber", e.target.value)}
              placeholder="INV-0001"
            />
          </Field>
          <Field label="Issue date">
            <TextInput
              type="date"
              value={invoice.issueDate}
              onChange={(e) => update("issueDate", e.target.value)}
            />
          </Field>
          <Field label="Due date">
            <TextInput
              type="date"
              value={invoice.dueDate}
              onChange={(e) => update("dueDate", e.target.value)}
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        index="04"
        title="Line items"
        subtitle="Add the products or services you're billing for."
        action={
          <button
            type="button"
            onClick={addItem}
            className="btn-ghost inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Add row
          </button>
        }
      >
        <div className="flex flex-col gap-2">
          {invoice.items.map((item, idx) => (
            <div
              key={item.id}
              className="grid grid-cols-12 items-end gap-x-3 gap-y-2 border-b rule py-4 last:border-b-0"
            >
              <Field label={idx === 0 ? "Description" : ""} className="col-span-12 sm:col-span-5">
                <TextInput
                  value={item.description}
                  onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  placeholder="Service or product"
                />
              </Field>
              <Field label="Qty" className="col-span-4 sm:col-span-2">
                <TextInput
                  type="number"
                  min={0}
                  step="any"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, { quantity: numberOrZero(e.target.value) })}
                />
              </Field>
              <Field label="Unit price" className="col-span-8 sm:col-span-2">
                <TextInput
                  type="number"
                  min={0}
                  step="any"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, { unitPrice: numberOrZero(e.target.value) })}
                />
              </Field>
              <div className="col-span-9 sm:col-span-2">
                <span className="eyebrow mb-1.5 block">Total</span>
                <div className="tnum truncate py-2 text-sm font-600 text-foreground">
                  {formatCurrency(lineTotal(item), invoice.currency)}
                </div>
              </div>
              <div className="col-span-3 flex justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={invoice.items.length <= 1}
                  aria-label="Remove row"
                  className="cursor-pointer rounded-lg border rule p-2 text-muted-foreground transition hover:border-destructive hover:text-destructive disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard index="05" title="Totals & currency">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Field label="Currency">
            <select
              value={invoice.currency}
              onChange={(e) => update("currency", e.target.value as InvoiceData["currency"])}
              className="field cursor-pointer"
            >
              {CURRENCY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Tax rate (%)">
            <TextInput
              type="number"
              min={0}
              step="any"
              value={invoice.taxRate}
              onChange={(e) => update("taxRate", numberOrZero(e.target.value))}
            />
          </Field>
          <Field label="Discount (amount)">
            <TextInput
              type="number"
              min={0}
              step="any"
              value={invoice.discount}
              onChange={(e) => update("discount", numberOrZero(e.target.value))}
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard index="06" title="Notes & terms" subtitle="Payment instructions, thank-you note, etc.">
        <TextArea
          value={invoice.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Payment due within 14 days…"
          className="min-h-[96px]"
        />
      </SectionCard>
    </div>
  );
}
