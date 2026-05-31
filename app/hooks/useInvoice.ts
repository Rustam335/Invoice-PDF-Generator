"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { InvoiceData, LineItem } from "../lib/types";
import { defaultInvoice, emptyItem, STORAGE_KEY } from "../lib/invoice";

function sanitize(parsed: unknown): InvoiceData | null {
  if (!parsed || typeof parsed !== "object") return null;
  const base = defaultInvoice();
  const data = { ...base, ...(parsed as Partial<InvoiceData>) };
  if (!Array.isArray(data.items) || data.items.length === 0) {
    data.items = base.items;
  }
  return data;
}

export function useInvoice() {
  const [invoice, setInvoice] = useState<InvoiceData>(defaultInvoice);
  const [loaded, setLoaded] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore draft from localStorage on first mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const restored = sanitize(JSON.parse(raw));
        if (restored) setInvoice(restored);
      }
    } catch {
      /* ignore corrupt drafts */
    }
    setLoaded(true);
  }, []);

  // Debounced persistence.
  useEffect(() => {
    if (!loaded) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(invoice));
      } catch {
        /* ignore quota errors */
      }
    }, 400);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [invoice, loaded]);

  const update = useCallback(<K extends keyof InvoiceData>(key: K, value: InvoiceData[K]) => {
    setInvoice((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updateItem = useCallback((id: string, patch: Partial<LineItem>) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const addItem = useCallback(() => {
    setInvoice((prev) => ({ ...prev, items: [...prev.items, emptyItem()] }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((item) => item.id !== id) : prev.items,
    }));
  }, []);

  const reset = useCallback(() => {
    setInvoice(defaultInvoice());
  }, []);

  const clear = useCallback(() => {
    const blank = defaultInvoice();
    setInvoice({
      ...blank,
      senderName: "",
      senderAddress: "",
      senderEmail: "",
      senderPhone: "",
      clientName: "",
      clientAddress: "",
      notes: "",
      discount: 0,
      taxRate: 0,
      items: [emptyItem()],
    });
  }, []);

  return { invoice, loaded, update, updateItem, addItem, removeItem, reset, clear };
}
