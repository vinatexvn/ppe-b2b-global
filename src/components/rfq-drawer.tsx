"use client";

import { CATALOGUE, findSku } from "@/data/ppe-schema";
import {
  nextTierAfter,
  tierFor,
  validateLineQuantity,
  validateMoq,
  type PricedLine,
  type SkuSummary,
} from "@/lib/rfq/pricing";
import { LIMITS, parseRfq, type FieldError } from "@/lib/rfq/validate";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  formatUom,
  formatUsdCents,
  getCountryOptions,
  UI_COPY,
} from "./format";
import { useRfq } from "./rfq-context";

interface RfqCreatedPayload {
  readonly rfqId: string;
  readonly receivedAt: string;
  readonly currency: "USD";
  readonly destinationCountry: string;
  readonly lines: readonly PricedLine[];
  readonly skus: readonly SkuSummary[];
  readonly indicativeTotalCents: number;
  readonly note: string;
}

interface ApiErrorPayload {
  readonly error?: string;
  readonly errors?: readonly FieldError[];
}

export function RfqDrawer() {
  const {
    lines,
    isDrawerOpen,
    skuTotals,
    pricedOrder,
    closeDrawer,
    addLine,
    addAnotherVariantLine,
    updateLine,
    stepLineQuantity,
    topUpSkuToMoq,
    removeLine,
    clearLines,
  } = useRfq();

  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("DE");
  const [notes, setNotes] = useState("");

  const [fieldErrors, setFieldErrors] = useState<readonly FieldError[]>([]);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<RfqCreatedPayload | null>(null);

  const countryOptions = useMemo(() => getCountryOptions(), []);
  const priorityCountries = useMemo(
    () => countryOptions.filter((c) => c.priority),
    [countryOptions],
  );
  const otherCountries = useMemo(
    () => countryOptions.filter((c) => !c.priority),
    [countryOptions],
  );

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const errorForPath = (path: string): string | undefined =>
    fieldErrors.find((err) => err.path === path)?.message;

  const buildRequestPayload = () => {
    const cleanLines = lines.map((l) => ({
      sku: l.sku,
      quantity: l.quantity,
      ...(l.size !== undefined && { size: l.size }),
      ...(l.color !== undefined && { color: l.color }),
    }));
    return {
      companyName,
      email,
      destinationCountry,
      lines: cleanLines,
      ...(contactName.trim().length > 0 && { contactName }),
      ...(notes.trim().length > 0 && { notes }),
    };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGeneralError(null);
    setFieldErrors([]);

    const payload = buildRequestPayload();
    const preflight = parseRfq(payload);
    if (!preflight.ok) {
      setFieldErrors(preflight.errors);
      setGeneralError("Please resolve the highlighted fields before submitting your RFQ.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data: unknown = await res.json().catch(() => null);

      if (res.status === 201 && data && typeof data === "object") {
        setSubmittedReceipt(data as RfqCreatedPayload);
        clearLines();
        return;
      }

      const errObj = (data ?? {}) as ApiErrorPayload;
      if (Array.isArray(errObj.errors)) {
        setFieldErrors(errObj.errors);
      }
      setGeneralError(errObj.error ?? `Submission failed (HTTP ${res.status}).`);
    } catch {
      setGeneralError("Network error while sending RFQ. Please check your connection and retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartNewRfq = () => {
    setSubmittedReceipt(null);
    setFieldErrors([]);
    setGeneralError(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request for Quotation drawer"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-5 py-4 text-white">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-orange-400">
              B2B EXPORT QUOTATION DESK
            </p>
            <h2 className="text-lg font-bold tracking-tight">Request for Quotation (RFQ)</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close RFQ drawer"
            className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {submittedReceipt ? (
            /* 201 Created Confirmation Receipt */
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    ✓
                  </span>
                  <h3 className="text-base font-bold">RFQ Received — Reference Issued</h3>
                </div>
                <p className="mt-1.5 text-xs text-emerald-800">
                  Your quotation request has been validated and logged for our export sales desk.
                </p>
                <dl className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-emerald-200/80 bg-white p-3 font-mono text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-[10px] uppercase text-slate-500">RFQ ID</dt>
                    <dd className="mt-0.5 break-all font-bold text-slate-900">
                      {submittedReceipt.rfqId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase text-slate-500">Destination &amp; Timestamp</dt>
                    <dd className="mt-0.5 text-slate-800">
                      {submittedReceipt.destinationCountry} ·{" "}
                      {new Date(submittedReceipt.receivedAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[11px] text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">SKU / Variant</th>
                      <th className="px-3.5 py-2.5 text-right">Qty</th>
                      <th className="px-3.5 py-2.5 text-right">Tier Unit</th>
                      <th className="px-3.5 py-2.5 text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {submittedReceipt.lines.map((line, i) => (
                      <tr key={`${line.sku}-${line.size ?? ""}-${line.color ?? ""}-${i}`}>
                        <td className="px-3.5 py-2.5">
                          <div className="font-bold text-slate-900">{line.sku}</div>
                          <div className="font-sans text-[11px] text-slate-500">
                            {[line.size && `Size ${line.size}`, line.color].filter(Boolean).join(" · ")}
                          </div>
                        </td>
                        <td className="px-3.5 py-2.5 text-right">{line.quantity.toLocaleString("en-US")}</td>
                        <td className="px-3.5 py-2.5 text-right">{formatUsdCents(line.unitPriceCents)}</td>
                        <td className="px-3.5 py-2.5 text-right font-semibold text-slate-900">
                          {formatUsdCents(line.lineTotalCents)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-slate-200 bg-slate-50 font-mono">
                    <tr>
                      <th colSpan={3} className="px-3.5 py-3 text-xs font-bold text-slate-700">
                        Indicative Ex-Works Total ({submittedReceipt.currency})
                      </th>
                      <td className="px-3.5 py-3 text-right text-sm font-bold text-slate-950">
                        {formatUsdCents(submittedReceipt.indicativeTotalCents)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                {submittedReceipt.note}
              </p>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleStartNewRfq}
                  className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  Prepare Another RFQ
                </button>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Done
                </button>
              </div>
            </div>
          ) : lines.length === 0 ? (
            /* Empty RFQ state with quick-add shortcuts */
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                No SKU Lines Selected
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Add one or more certified PPE items at their MOQ to calculate volume tier pricing and
                submit an export RFQ.
              </p>
              <div className="mt-5 space-y-2 text-left">
                <p className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                  Quick-Add Sample Catalogue SKUs at MOQ:
                </p>
                {CATALOGUE.map((item) => (
                  <button
                    key={item.sku}
                    type="button"
                    onClick={() => addLine(item, { openDrawer: true })}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs transition hover:border-orange-500 hover:bg-orange-50/30"
                  >
                    <div>
                      <span className="font-mono font-bold text-slate-900">{item.sku}</span>
                      <span className="ml-2 font-medium text-slate-700">{item.name}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-orange-600">
                      + MOQ {item.moq.toLocaleString("en-US")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Active RFQ Builder & Buyer Form */
            <form id="rfq-drawer-form" onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* 1. SKU Summaries & Line Editors */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                    1. Selected PPE Lines ({lines.length})
                  </h3>
                  <button
                    type="button"
                    onClick={clearLines}
                    className="text-xs font-medium text-slate-500 hover:text-rose-600"
                  >
                    Clear all
                  </button>
                </div>

                {Array.from(skuTotals.entries()).map(([skuCode, totalQty]) => {
                  const product = findSku(skuCode);
                  if (!product) return null;
                  const moqCheck = validateMoq(product, totalQty);
                  const currentTier =
                    product.priceVisibility === "public_list"
                      ? tierFor(product.priceTiers, totalQty)
                      : null;
                  const nextTier =
                    product.priceVisibility === "public_list"
                      ? nextTierAfter(product.priceTiers, totalQty)
                      : null;

                  const skuLineIndices = lines
                    .map((l, idx) => ({ line: l, idx }))
                    .filter((entry) => entry.line.sku === skuCode);

                  return (
                    <div
                      key={skuCode}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70"
                    >
                      {/* SKU group header */}
                      <div className="border-b border-slate-200 bg-white px-3.5 py-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-bold text-slate-900">
                              {product.sku}
                            </span>
                            <h4 className="text-xs font-semibold text-slate-800">{product.name}</h4>
                          </div>
                          <div className="text-right font-mono text-xs">
                            <span className="font-bold text-slate-900">
                              {totalQty.toLocaleString("en-US")} / {product.moq.toLocaleString("en-US")}{" "}
                              {formatUom(product.uom, product.moq)}
                            </span>
                            {currentTier && (
                              <div className="text-[11px] font-semibold text-emerald-700">
                                {formatUsdCents(currentTier.unitPriceCents)} / {product.uom}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* MOQ status or next volume tier hint */}
                        {moqCheck.length > 0 ? (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-950">
                            <span>{moqCheck[0]?.message}</span>
                            <button
                              type="button"
                              onClick={() => topUpSkuToMoq(product)}
                              className="shrink-0 rounded bg-amber-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white hover:bg-amber-800"
                            >
                              Top up to {product.moq.toLocaleString("en-US")}
                            </button>
                          </div>
                        ) : (
                          nextTier && (
                            <p className="mt-1.5 font-mono text-[11px] text-slate-600">
                              Volume break: add{" "}
                              <strong className="text-slate-900">
                                {(nextTier.minQty - totalQty).toLocaleString("en-US")}
                              </strong>{" "}
                              more {formatUom(product.uom, nextTier.minQty - totalQty)} to unlock{" "}
                              <strong className="text-emerald-700">
                                {formatUsdCents(nextTier.unitPriceCents)}/{product.uom}
                              </strong>
                            </p>
                          )
                        )}
                      </div>

                      {/* Individual size/colour lines for this SKU */}
                      <div className="divide-y divide-slate-200/80 p-3">
                        {skuLineIndices.map(({ line, idx }) => {
                          const qtyIssues = validateLineQuantity(product, line.quantity);
                          const serverQtyErr = errorForPath(`lines[${idx}].quantity`);

                          return (
                            <div key={`${line.sku}-${line.size ?? ""}-${line.color ?? ""}-${idx}`} className="py-2.5 first:pt-0 last:pb-0">
                              <div className="grid grid-cols-12 items-center gap-2">
                                <div className="col-span-3">
                                  <label htmlFor={`rfq-size-${idx}`} className="block text-[10px] font-medium text-slate-500">
                                    Size
                                  </label>
                                  <select
                                    id={`rfq-size-${idx}`}
                                    value={line.size ?? product.sizes[0] ?? ""}
                                    onChange={(e) => updateLine(idx, { size: e.target.value })}
                                    className="mt-0.5 w-full rounded border border-slate-300 bg-white px-1.5 py-1.5 text-xs text-slate-900"
                                  >
                                    {product.sizes.map((sz) => (
                                      <option key={sz} value={sz}>
                                        {sz}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="col-span-4">
                                  <label htmlFor={`rfq-color-${idx}`} className="block text-[10px] font-medium text-slate-500">
                                    Colour
                                  </label>
                                  <select
                                    id={`rfq-color-${idx}`}
                                    value={line.color ?? product.colors[0] ?? ""}
                                    onChange={(e) => updateLine(idx, { color: e.target.value })}
                                    className="mt-0.5 w-full rounded border border-slate-300 bg-white px-1.5 py-1.5 text-xs text-slate-900"
                                  >
                                    {product.colors.map((clr) => (
                                      <option key={clr} value={clr}>
                                        {clr}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="col-span-4">
                                  <label htmlFor={`rfq-qty-${idx}`} className="block text-[10px] font-medium text-slate-500">
                                    Qty (×{product.orderIncrement})
                                  </label>
                                  <div className="mt-0.5 flex items-center">
                                    <button
                                      type="button"
                                      onClick={() => stepLineQuantity(idx, -1)}
                                      aria-label={`Decrease quantity for ${line.sku}`}
                                      className="rounded-l border border-slate-300 bg-white px-2 py-1 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
                                    >
                                      −
                                    </button>
                                    <input
                                      id={`rfq-qty-${idx}`}
                                      type="number"
                                      min={product.orderIncrement}
                                      step={product.orderIncrement}
                                      value={Number.isFinite(line.quantity) ? line.quantity : ""}
                                      onChange={(e) =>
                                        updateLine(idx, { quantity: Number(e.target.value) })
                                      }
                                      className="w-full border-y border-slate-300 bg-white px-1.5 py-1 text-center font-mono text-xs font-semibold text-slate-900 focus:outline-none"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => stepLineQuantity(idx, 1)}
                                      aria-label={`Increase quantity for ${line.sku}`}
                                      className="rounded-r border border-slate-300 bg-white px-2 py-1 font-mono text-xs font-bold text-slate-700 hover:bg-slate-100"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>

                                <div className="col-span-1 pt-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => removeLine(idx)}
                                    aria-label={`Remove ${line.sku} line`}
                                    className="rounded p-1 text-xs text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                  >
                                    ✕
                                  </button>
                                </div>
                              </div>

                              {(qtyIssues[0]?.message ?? serverQtyErr) && (
                                <p className="mt-1 text-[11px] font-medium text-rose-600">
                                  {qtyIssues[0]?.message ?? serverQtyErr}
                                </p>
                              )}
                            </div>
                          );
                        })}

                        {(product.sizes.length > 1 || product.colors.length > 1) && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => addAnotherVariantLine(product)}
                              className="font-mono text-[11px] font-semibold text-orange-600 hover:text-orange-700 hover:underline"
                            >
                              + Split / add another size or colour for {product.sku}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 2. Buyer Company & Destination Details */}
              <div className="space-y-3.5 border-t border-slate-200 pt-5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-600">
                  2. Buyer &amp; Export Destination
                </h3>

                <div>
                  <label htmlFor="rfq-company" className="block text-xs font-semibold text-slate-800">
                    Company Name <span className="text-orange-600">*</span>
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    required
                    maxLength={LIMITS.companyName.max}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. NordSafety Industrial Distribution GmbH"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                  {errorForPath("companyName") && (
                    <p className="mt-1 text-xs text-rose-600">{errorForPath("companyName")}</p>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-contact" className="block text-xs font-semibold text-slate-800">
                      Contact Name
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      maxLength={LIMITS.contactName.max}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Procurement / HSE Buyer"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                    />
                    {errorForPath("contactName") && (
                      <p className="mt-1 text-xs text-rose-600">{errorForPath("contactName")}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-country" className="block text-xs font-semibold text-slate-800">
                      Destination Country <span className="text-orange-600">*</span>
                    </label>
                    <select
                      id="rfq-country"
                      required
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                    >
                      <optgroup label="Key Export Markets">
                        {priorityCountries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} ({c.code})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="All Countries (ISO 3166-1)">
                        {otherCountries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name} ({c.code})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    {errorForPath("destinationCountry") && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errorForPath("destinationCountry")}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-email" className="block text-xs font-semibold text-slate-800">
                    Business Email <span className="text-orange-600">*</span>
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    required
                    maxLength={LIMITS.email.max}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="purchasing@company.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                  {errorForPath("email") && (
                    <p className="mt-1 text-xs text-rose-600">{errorForPath("email")}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="rfq-notes" className="block text-xs font-semibold text-slate-800">
                      Private Label / Shipping / Compliance Notes
                    </label>
                    <span className="font-mono text-[10px] text-slate-400">
                      {notes.length}/{LIMITS.notes.max}
                    </span>
                  </div>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    maxLength={LIMITS.notes.max}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional: Target delivery port (CIF/FOB), custom logo embroidery, third-party SGS/Intertek inspection..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
                  />
                  {errorForPath("notes") && (
                    <p className="mt-1 text-xs text-rose-600">{errorForPath("notes")}</p>
                  )}
                </div>
              </div>

              {generalError && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                >
                  {generalError}
                </div>
              )}
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {!submittedReceipt && lines.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Indicative Ex-Works Total (USD)
              </span>
              {pricedOrder.ok ? (
                <span className="font-mono text-lg font-bold text-slate-950">
                  {formatUsdCents(pricedOrder.totalCents)}
                </span>
              ) : (
                <span className="font-mono text-xs font-semibold text-amber-700">
                  Adjust quantities to meet MOQ / pack multiples
                </span>
              )}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{UI_COPY.indicativeDisclaimer}</p>

            <button
              type="submit"
              form="rfq-drawer-form"
              disabled={isSubmitting || !pricedOrder.ok}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              {isSubmitting ? "Submitting RFQ to Export Desk..." : "Submit Official B2B RFQ →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
