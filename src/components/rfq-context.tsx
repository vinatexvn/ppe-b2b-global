"use client";

import { findSku, type PpeSku } from "@/data/ppe-schema";
import {
  priceOrder,
  totalsBySku,
  type OrderLine,
  type OrderPriceResult,
} from "@/lib/rfq/pricing";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "workx_b2b_rfq_lines_v1";

export interface AddLineOptions {
  readonly quantity?: number;
  readonly size?: string;
  readonly color?: string;
  readonly openDrawer?: boolean;
}

interface RfqContextValue {
  readonly lines: readonly OrderLine[];
  readonly isDrawerOpen: boolean;
  readonly detailSku: string | null;
  readonly skuTotals: ReadonlyMap<string, number>;
  readonly totalUnits: number;
  readonly pricedOrder: OrderPriceResult;
  readonly openDrawer: () => void;
  readonly closeDrawer: () => void;
  readonly openDetail: (sku: string) => void;
  readonly closeDetail: () => void;
  readonly addLine: (product: PpeSku, options?: AddLineOptions) => void;
  readonly addAnotherVariantLine: (product: PpeSku) => void;
  readonly updateLine: (index: number, patch: Partial<OrderLine>) => void;
  readonly stepLineQuantity: (index: number, stepDelta: number) => void;
  readonly topUpSkuToMoq: (product: PpeSku) => void;
  readonly removeLine: (index: number) => void;
  readonly clearLines: () => void;
}

const RfqContext = createContext<RfqContextValue | null>(null);

function mergeDuplicateLines(lines: readonly OrderLine[]): OrderLine[] {
  const map = new Map<string, OrderLine>();
  for (const line of lines) {
    const key = `${line.sku}|${line.size ?? ""}|${line.color ?? ""}`;
    const existing = map.get(key);
    if (existing) {
      map.set(key, { ...existing, quantity: existing.quantity + line.quantity });
    } else {
      map.set(key, line);
    }
  }
  return Array.from(map.values());
}

function isStoredLineArray(raw: unknown): raw is OrderLine[] {
  if (!Array.isArray(raw)) return false;
  return raw.every((item) => {
    if (typeof item !== "object" || item === null) return false;
    const rec = item as Record<string, unknown>;
    if (typeof rec.sku !== "string" || typeof rec.quantity !== "number") return false;
    const p = findSku(rec.sku);
    if (!p) return false;
    if (rec.size !== undefined && (typeof rec.size !== "string" || !p.sizes.includes(rec.size))) return false;
    if (rec.color !== undefined && (typeof rec.color !== "string" || !p.colors.includes(rec.color))) return false;
    return true;
  });
}

export function RfqProvider({ children }: { readonly children: ReactNode }) {
  const [lines, setLines] = useState<readonly OrderLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [detailSku, setDetailSku] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredLineArray(parsed)) {
          setLines(mergeDuplicateLines(parsed));
        }
      }
    } catch {
      // Ignore storage errors in private browsing
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Ignore quota errors
    }
  }, [lines, hydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openDetail = useCallback((sku: string) => setDetailSku(sku), []);
  const closeDetail = useCallback(() => setDetailSku(null), []);

  const addLine = useCallback((product: PpeSku, options?: AddLineOptions) => {
    const size = options?.size ?? product.sizes[0];
    const color = options?.color ?? product.colors[0];

    setLines((prev) => {
      const currentSkuTotal = totalsBySku(prev).get(product.sku) ?? 0;
      const defaultQty = currentSkuTotal === 0 ? product.moq : product.orderIncrement;
      const quantity = options?.quantity ?? defaultQty;
      const nextLine: OrderLine = {
        sku: product.sku,
        quantity,
        ...(size !== undefined && { size }),
        ...(color !== undefined && { color }),
      };
      return mergeDuplicateLines([...prev, nextLine]);
    });

    if (options?.openDrawer !== false) {
      setIsDrawerOpen(true);
    }
  }, []);

  const addAnotherVariantLine = useCallback((product: PpeSku) => {
    setLines((prev) => {
      const usedCombos = new Set(
        prev.filter((l) => l.sku === product.sku).map((l) => `${l.size ?? ""}|${l.color ?? ""}`),
      );
      let chosenSize = product.sizes[0];
      let chosenColor = product.colors[0];
      outer: for (const c of product.colors) {
        for (const s of product.sizes) {
          if (!usedCombos.has(`${s}|${c}`)) {
            chosenSize = s;
            chosenColor = c;
            break outer;
          }
        }
      }
      const nextLine: OrderLine = {
        sku: product.sku,
        quantity: product.orderIncrement,
        ...(chosenSize !== undefined && { size: chosenSize }),
        ...(chosenColor !== undefined && { color: chosenColor }),
      };
      return mergeDuplicateLines([...prev, nextLine]);
    });
  }, []);

  const updateLine = useCallback((index: number, patch: Partial<OrderLine>) => {
    setLines((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const updated: OrderLine = { ...target, ...patch };
      const copy = prev.map((item, idx) => (idx === index ? updated : item));
      return mergeDuplicateLines(copy);
    });
  }, []);

  const stepLineQuantity = useCallback((index: number, stepDelta: number) => {
    setLines((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const product = findSku(target.sku);
      const step = product?.orderIncrement ?? 1;
      const nextQty = Math.max(step, target.quantity + stepDelta * step);
      return prev.map((item, idx) => (idx === index ? { ...item, quantity: nextQty } : item));
    });
  }, []);

  const topUpSkuToMoq = useCallback((product: PpeSku) => {
    setLines((prev) => {
      const currentTotal = totalsBySku(prev).get(product.sku) ?? 0;
      if (currentTotal >= product.moq) return prev;
      const deficit = product.moq - currentTotal;
      const roundedAdd = Math.ceil(deficit / product.orderIncrement) * product.orderIncrement;
      const firstIdx = prev.findIndex((l) => l.sku === product.sku);
      if (firstIdx === -1) {
        const size = product.sizes[0];
        const color = product.colors[0];
        return [
          ...prev,
          {
            sku: product.sku,
            quantity: product.moq,
            ...(size !== undefined && { size }),
            ...(color !== undefined && { color }),
          },
        ];
      }
      return prev.map((item, idx) =>
        idx === firstIdx ? { ...item, quantity: item.quantity + roundedAdd } : item,
      );
    });
  }, []);

  const removeLine = useCallback((index: number) => {
    setLines((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const clearLines = useCallback(() => {
    setLines([]);
  }, []);

  const skuTotals = useMemo(() => totalsBySku(lines), [lines]);
  const totalUnits = useMemo(() => lines.reduce((acc, l) => acc + l.quantity, 0), [lines]);
  const pricedOrder = useMemo(() => priceOrder(lines, findSku), [lines]);

  const value = useMemo<RfqContextValue>(
    () => ({
      lines,
      isDrawerOpen,
      detailSku,
      skuTotals,
      totalUnits,
      pricedOrder,
      openDrawer,
      closeDrawer,
      openDetail,
      closeDetail,
      addLine,
      addAnotherVariantLine,
      updateLine,
      stepLineQuantity,
      topUpSkuToMoq,
      removeLine,
      clearLines,
    }),
    [
      lines,
      isDrawerOpen,
      detailSku,
      skuTotals,
      totalUnits,
      pricedOrder,
      openDrawer,
      closeDrawer,
      openDetail,
      closeDetail,
      addLine,
      addAnotherVariantLine,
      updateLine,
      stepLineQuantity,
      topUpSkuToMoq,
      removeLine,
      clearLines,
    ],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq(): RfqContextValue {
  const ctx = useContext(RfqContext);
  if (!ctx) {
    throw new Error("useRfq must be used within an RfqProvider");
  }
  return ctx;
}
