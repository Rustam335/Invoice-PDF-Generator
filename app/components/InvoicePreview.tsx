"use client";

import { forwardRef } from "react";
import type { InvoiceData } from "../lib/types";
import { formatCurrency } from "../lib/currency";
import { computeTotals, formatDate, lineTotal } from "../lib/invoice";

interface Props {
  invoice: InvoiceData;
}

/**
 * The printable "paper" invoice. It deliberately uses plain hex colors and
 * inline-friendly styles (no theme CSS variables for COLOR, no color-mix /
 * oklch) so html2canvas@1.4.1 can rasterize it faithfully into a PDF.
 * Font-family CSS variables are fine — they resolve to font names, not colors.
 */
const InvoicePreview = forwardRef<HTMLDivElement, Props>(function InvoicePreview({ invoice }, ref) {
  const totals = computeTotals(invoice);

  // MASTER palette — HEX ONLY (no oklch / color-mix / CSS vars for color)
  // so html2canvas@1.4.1 rasterizes the proof faithfully.
  const ink = "#0f172a";       // foreground
  const inkSoft = "#475569";   // secondary text
  const muted = "#64748b";     // tertiary / labels
  const accent = "#059669";    // paid green
  const navy = "#1e3a5f";      // primary
  const rule = "#e4e7eb";      // border
  const ruleSoft = "#f1f3f5";  // muted divider

  // The printable proof is always a light "paper" sheet regardless of theme.
  const displayFont = "var(--font-sans), ui-sans-serif, system-ui, sans-serif";
  const bodyFont = "var(--font-sans), ui-sans-serif, system-ui, sans-serif";
  const monoFont = "var(--font-sans), ui-sans-serif, system-ui, sans-serif";

  const multiline = (text: string) =>
    text.split("\n").map((line, i) => (
      <span key={i} style={{ display: "block" }}>
        {line || " "}
      </span>
    ));

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-[820px]"
      style={{ backgroundColor: "#ffffff", color: ink, fontFamily: bodyFont }}
    >
      <div className="px-8 py-10 sm:px-12 sm:py-14">
        {/* Masthead */}
        <div
          className="flex flex-wrap items-start justify-between gap-6 pb-8"
          style={{ borderBottom: `1px solid ${ink}` }}
        >
          <div>
            <p
              style={{
                fontFamily: monoFont,
                fontSize: "10px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: muted,
                marginBottom: "10px",
              }}
            >
              From
            </p>
            <h1
              style={{
                fontFamily: displayFont,
                fontSize: "22px",
                fontWeight: 600,
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
              }}
            >
              {invoice.senderName || "Your Business"}
            </h1>
            <div style={{ marginTop: "6px", fontSize: "13px", lineHeight: 1.6, color: inkSoft }}>
              {multiline(invoice.senderAddress || "")}
            </div>
            <div style={{ marginTop: "8px", fontSize: "13px", color: inkSoft }}>
              {invoice.senderEmail && <span style={{ display: "block" }}>{invoice.senderEmail}</span>}
              {invoice.senderPhone && <span style={{ display: "block" }}>{invoice.senderPhone}</span>}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <h2
              style={{
                fontFamily: displayFont,
                fontSize: "40px",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                color: navy,
              }}
            >
              Invoice
            </h2>
            <p
              style={{
                marginTop: "8px",
                fontFamily: monoFont,
                fontSize: "13px",
                letterSpacing: "0.04em",
                color: ink,
              }}
            >
              {invoice.invoiceNumber || "—"}
            </p>
            <dl style={{ marginTop: "16px", fontSize: "13px" }}>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginBottom: "4px" }}>
                <dt style={{ color: muted }}>Issued</dt>
                <dd style={{ width: "7rem", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                  {formatDate(invoice.issueDate)}
                </dd>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <dt style={{ color: muted }}>Due</dt>
                <dd style={{ width: "7rem", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                  {formatDate(invoice.dueDate)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bill to */}
        <div style={{ paddingTop: "28px", paddingBottom: "28px" }}>
          <p
            style={{
              fontFamily: monoFont,
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: muted,
            }}
          >
            Billed to
          </p>
          <p
            style={{
              marginTop: "8px",
              fontFamily: displayFont,
              fontSize: "17px",
              fontWeight: 500,
            }}
          >
            {invoice.clientName || "Client name"}
          </p>
          <div style={{ marginTop: "4px", fontSize: "13px", lineHeight: 1.6, color: inkSoft }}>
            {multiline(invoice.clientAddress || "")}
          </div>
        </div>

        {/* Items */}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
          <thead>
            <tr style={{ textAlign: "left", borderTop: `1px solid ${ink}`, borderBottom: `1px solid ${rule}` }}>
              <th style={{ padding: "10px 4px 10px 0", fontFamily: monoFont, fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: muted, fontWeight: 500 }}>
                Description
              </th>
              <th style={{ padding: "10px 8px", textAlign: "right", fontFamily: monoFont, fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: muted, fontWeight: 500 }}>
                Qty
              </th>
              <th style={{ padding: "10px 8px", textAlign: "right", fontFamily: monoFont, fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: muted, fontWeight: 500 }}>
                Unit price
              </th>
              <th style={{ padding: "10px 0 10px 8px", textAlign: "right", fontFamily: monoFont, fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", color: muted, fontWeight: 500 }}>
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id} style={{ borderBottom: `1px solid ${rule}` }}>
                <td style={{ padding: "14px 4px 14px 0", verticalAlign: "top" }}>
                  {item.description || <span style={{ color: muted, fontStyle: "italic" }}>Item description</span>}
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right", verticalAlign: "top", fontFamily: monoFont, fontVariantNumeric: "tabular-nums" }}>
                  {item.quantity}
                </td>
                <td style={{ padding: "14px 8px", textAlign: "right", verticalAlign: "top", fontFamily: monoFont, fontVariantNumeric: "tabular-nums" }}>
                  {formatCurrency(item.unitPrice, invoice.currency)}
                </td>
                <td style={{ padding: "14px 0 14px 8px", textAlign: "right", verticalAlign: "top", fontFamily: monoFont, fontVariantNumeric: "tabular-nums", fontWeight: 500 }}>
                  {formatCurrency(lineTotal(item), invoice.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
          <div style={{ width: "100%", maxWidth: "20rem", fontSize: "13px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
              <span style={{ color: muted }}>Subtotal</span>
              <span style={{ fontFamily: monoFont, fontVariantNumeric: "tabular-nums" }}>
                {formatCurrency(totals.subtotal, invoice.currency)}
              </span>
            </div>
            {totals.discount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                <span style={{ color: muted }}>Discount</span>
                <span style={{ fontFamily: monoFont, fontVariantNumeric: "tabular-nums" }}>
                  −{formatCurrency(totals.discount, invoice.currency)}
                </span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: `1px solid ${rule}`, paddingBottom: "10px" }}>
              <span style={{ color: muted }}>Tax ({invoice.taxRate || 0}%)</span>
              <span style={{ fontFamily: monoFont, fontVariantNumeric: "tabular-nums" }}>
                {formatCurrency(totals.taxAmount, invoice.currency)}
              </span>
            </div>
            <div
              style={{
                marginTop: "12px",
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: "10px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: ink,
                }}
              >
                Total due
              </span>
              <span
                style={{
                  fontFamily: displayFont,
                  fontSize: "26px",
                  fontWeight: 800,
                  color: accent,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {formatCurrency(totals.total, invoice.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes.trim() && (
          <div style={{ marginTop: "40px", paddingTop: "24px", borderTop: `1px solid ${rule}` }}>
            <p
              style={{
                fontFamily: monoFont,
                fontSize: "10px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: muted,
              }}
            >
              Notes
            </p>
            <p style={{ marginTop: "8px", whiteSpace: "pre-line", fontSize: "13px", lineHeight: 1.7, color: inkSoft }}>
              {invoice.notes}
            </p>
          </div>
        )}

        <p
          style={{
            marginTop: "44px",
            textAlign: "center",
            fontFamily: bodyFont,
            fontSize: "13px",
            color: muted,
            borderTop: `1px solid ${ruleSoft}`,
            paddingTop: "20px",
          }}
        >
          Thank you for your business.
        </p>
      </div>
    </div>
  );
});

export default InvoicePreview;
