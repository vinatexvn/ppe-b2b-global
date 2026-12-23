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
import { MAX_COMPARE_SKUS } from "./format";

const STORAGE_KEY = "workx_b2b_rfq_lines_v1";
const COMPARE_STORAGE_KEY = "workx_b2b_compare_skus_v1";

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
  readonly compareSkus: readonly string[];
  readonly isCompareOpen: boolean;
  readonly compareNotice: string | null;
  readonly skuTotals: ReadonlyMap<string, number>;
  readonly totalUnits: number;
  readonly pricedOrder: OrderPriceResult;
  readonly openDrawer: () => void;
  readonly closeDrawer: () => void;
  readonly openDetail: (sku: string) => void;
  readonly closeDetail: () => void;
  readonly toggleCompareSku: (sku: string) => void;
  readonly removeCompareSku: (sku: string) => void;
  readonly clearCompare: () => void;
  readonly openCompare: () => void;
  readonly closeCompare: () => void;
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

function sanitizeStoredCompareSkus(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const unique: string[] = [];
  for (const item of raw) {
    if (typeof item === "string" && findSku(item) && !unique.includes(item)) {
      unique.push(item);
      if (unique.length >= MAX_COMPARE_SKUS) break;
    }
  }
  return unique;
}

export function RfqProvider({ children }: { readonly children: ReactNode }) {
  const [lines, setLines] = useState<readonly OrderLine[]>([]);
  const [compareSkus, setCompareSkus] = useState<readonly string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [detailSku, setDetailSku] = useState<string | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredLineArray(parsed)) {
          setLines(mergeDuplicateLines(parsed));
        }
      }
      const savedCompare = window.sessionStorage.getItem(COMPARE_STORAGE_KEY);
      if (savedCompare) {
        const parsedCompare: unknown = JSON.parse(savedCompare);
        setCompareSkus(sanitizeStoredCompareSkus(parsedCompare));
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
      window.sessionStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareSkus));
    } catch {
      // Ignore quota errors
    }
  }, [lines, compareSkus, hydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openDetail = useCallback((sku: string) => setDetailSku(sku), []);
  const closeDetail = useCallback(() => setDetailSku(null), []);
  const openCompare = useCallback(() => setIsCompareOpen(true), []);
  const closeCompare = useCallback(() => setIsCompareOpen(false), []);

  const toggleCompareSku = useCallback((sku: string) => {
    if (!findSku(sku)) return;
    setCompareSkus((prev) => {
      if (prev.includes(sku)) {
        setCompareNotice(null);
        return prev.filter((item) => item !== sku);
      }
      if (prev.length >= MAX_COMPARE_SKUS) {
        setCompareNotice(`Compare limit reached (${MAX_COMPARE_SKUS} SKUs max). Remove one SKU first.`);
        return prev;
      }
      setCompareNotice(null);
      return [...prev, sku];
    });
  }, []);

  const removeCompareSku = useCallback((sku: string) => {
    setCompareNotice(null);
    setCompareSkus((prev) => prev.filter((item) => item !== sku));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareNotice(null);
    setCompareSkus([]);
    setIsCompareOpen(false);
  }, []);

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
      compareSkus,
      isCompareOpen,
      compareNotice,
      skuTotals,
      totalUnits,
      pricedOrder,
      openDrawer,
      closeDrawer,
      openDetail,
      closeDetail,
      toggleCompareSku,
      removeCompareSku,
      clearCompare,
      openCompare,
      closeCompare,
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
      compareSkus,
      isCompareOpen,
      compareNotice,
      skuTotals,
      totalUnits,
      pricedOrder,
      openDrawer,
      closeDrawer,
      openDetail,
      closeDetail,
      toggleCompareSku,
      removeCompareSku,
      clearCompare,
      openCompare,
      closeCompare,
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
