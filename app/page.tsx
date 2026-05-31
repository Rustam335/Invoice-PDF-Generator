"use client";

import { useRef } from "react";
import Header from "./components/Header";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import { useInvoice } from "./hooks/useInvoice";
import { usePdf } from "./hooks/usePdf";
import { computeTotals } from "./lib/invoice";
import { formatCurrency } from "./lib/currency";
import { DownloadIcon, EraserIcon, RefreshIcon, SparkIcon } from "./components/icons";

export default function Home() {
  const { invoice, loaded, update, updateItem, addItem, removeItem, reset, clear } = useInvoice();
  const { download, generating } = usePdf();
  const previewRef = useRef<HTMLDivElement>(null);

  const totals = computeTotals(invoice);

  const handleDownload = () => {
    const fileName = `${invoice.invoiceNumber || "invoice"}.pdf`.replace(/\s+/g, "-");
    void download(previewRef.current, fileName);
  };

  return (
    <div className="flex min-h-full flex-col bg-background">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        {/* Hero / masthead */}
        <div className="reveal reveal-1 mb-10 border-b rule pb-10">
          <p className="eyebrow mb-4">Client-side · No sign-up</p>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 className="text-[2.25rem] font-800 leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl">
              Create clean invoices and
              <span className="text-accent"> export them as PDF.</span>
            </h1>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-foreground-soft lg:pb-1">
              Fill in the details on the left, preview a pixel-perfect proof on the right, then
              export a faithful A4 PDF. Every keystroke stays in your browser — nothing is uploaded.
            </p>
          </div>

          {/* Action bar */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={generating}
              className="btn-primary inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm tracking-wide disabled:cursor-not-allowed disabled:opacity-60"
            >
              {generating ? (
                <RefreshIcon className="h-4 w-4 animate-spin" />
              ) : (
                <DownloadIcon className="h-4 w-4" />
              )}
              {generating ? "Generating…" : "Export PDF"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="btn-ghost inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm"
            >
              <SparkIcon className="h-4 w-4" />
              Sample
            </button>
            <button
              type="button"
              onClick={clear}
              className="btn-ghost inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm"
            >
              <EraserIcon className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Form */}
          <div className="reveal reveal-2">
            <InvoiceForm
              invoice={invoice}
              update={update}
              updateItem={updateItem}
              addItem={addItem}
              removeItem={removeItem}
            />
          </div>

          {/* Preview */}
          <div className="reveal reveal-3 lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-end justify-between border-b rule pb-3">
              <h2 className="eyebrow">Live preview</h2>
              <span className="tnum text-sm font-700 text-foreground">
                {formatCurrency(totals.total, invoice.currency)}
              </span>
            </div>
            <div className="card overflow-hidden p-3 sm:p-5">
              <div className="overflow-x-auto rounded-md bg-white shadow-[var(--shadow-md)] ring-1 ring-black/5">
                <InvoicePreview ref={previewRef} invoice={invoice} />
              </div>
            </div>
          </div>
        </div>

        {!loaded && (
          <p className="mt-6 text-center text-xs text-muted-foreground">Restoring your saved draft…</p>
        )}
      </main>

      <footer className="border-t rule py-7">
        <p className="text-center text-xs text-muted-foreground">
          Your data never leaves this browser. Built with Next.js, Tailwind &amp; jsPDF.
        </p>
      </footer>
    </div>
  );
}
