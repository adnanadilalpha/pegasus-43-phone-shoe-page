"use client";

import { useEffect, useState } from "react";
import type { SizeSku } from "@/types/size";
import { getCtaState, getShippingNote, isSoldOut } from "@/lib/stock";
import ProductGallery from "./ProductGallery";
import SizeGrid from "./SizeGrid";
import { HeartIcon, Star } from "./icons";

type ShoePageProps = {
  sizes: SizeSku[];
};

export default function ShoePage({ sizes }: ShoePageProps) {
  const product = sizes[0];
  const ordered = [...sizes].sort((a, b) => a.display_order - b.display_order);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const selected = ordered.find((s) => s.sku === selectedSku) ?? null;
  const cta = getCtaState(selected);

  useEffect(() => {
    if (!alertMessage) return;
    const timer = window.setTimeout(() => setAlertMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [alertMessage]);

  const handleCta = () => {
    if (!selected) return;
    if (isSoldOut(selected)) {
      setAlertMessage(
        `Back-in-stock alert set for ${selected.size_label}. We’ll email you when it’s available.`,
      );
      return;
    }
    setAlertMessage(`${selected.size_label} added to bag.`);
  };

  return (
    <div className="min-h-dvh bg-nike-light">
      <main className="relative mx-auto w-full max-w-93.75 bg-white pb-28 text-nike-black">
        <ProductGallery />

        <section className="px-6 pt-6">
          <div className="flex h-22 flex-col justify-center overflow-hidden">
            <p className="text-sm leading-none text-nike-grey">
              Men&apos;s Road Running Shoes
            </p>
            <h1 className="mt-1.5 truncate text-[28px] leading-8 font-medium tracking-tight">
              {product.product_name}
            </h1>
            <p
              data-testid="price"
              className="mt-1.5 h-6 text-base leading-6 font-medium tabular-nums"
            >
              ${product.price.toFixed(0)}
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3.5 border-b border-nike-border pb-6">
            <span
              className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-nike-black ring-offset-2"
              aria-hidden
            >
              <span className="absolute inset-0 bg-linear-to-br from-neutral-900 via-neutral-100 to-neutral-200" />
              <span className="absolute inset-x-0 bottom-0 h-2 bg-nike-volt" />
            </span>
            <div>
              <p className="text-sm font-medium">{product.colorway}</p>
              <p className="mt-0.5 text-[13px] text-nike-grey">1 Color</p>
            </div>
          </div>
        </section>

        <SizeGrid
          sizes={ordered}
          selectedSku={selectedSku}
          onSelect={setSelectedSku}
        />

        {/* Spacer note under grid — sticky bar carries the real CTA */}
        <p className="px-6 pt-4 pb-2 text-center text-xs leading-5 text-nike-grey">
          {getShippingNote(selected)}
        </p>

        <section className="mt-4 border-t border-nike-border px-6 py-8">
          <h2 className="text-xl leading-6 font-medium tracking-tight">
            Responsive daily miles
          </h2>
          <p className="mt-4 text-[15px] leading-6 text-nike-grey">
            Built for the everyday run. Breathable upper, secure midfoot fit,
            and cushioning that stays lively from easy warm-ups to longer
            efforts.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-nike-border pb-3">
              <dt className="text-nike-grey">Color Shown</dt>
              <dd className="text-right font-medium">{product.colorway}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-nike-border pb-3">
              <dt className="text-nike-grey">Style</dt>
              <dd className="font-medium">{product.style_code}</dd>
            </div>
          </dl>
        </section>

        <section className="border-t border-nike-border px-6 py-8">
          <h2 className="text-xl font-medium tracking-tight">Reviews</h2>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} filled />
              ))}
            </div>
            <p className="text-[13px] text-nike-grey">4.7 · 128 Reviews</p>
          </div>

          <ul className="mt-6">
            <li className="border-b border-nike-border py-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[15px] font-medium">True to size</p>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} filled small />
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-5 text-nike-grey">
                Soft landings on pavement, no break-in needed. Daily trainer
                that still feels light past 8 miles.
              </p>
              <p className="mt-3 text-[11px] tracking-wider text-nike-grey uppercase">
                Jordan · Verified Buyer
              </p>
            </li>
            <li className="py-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[15px] font-medium">Everyday Pegasus</p>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} filled={i < 4} small />
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-5 text-nike-grey">
                Stable enough for longer efforts, cushioned for recovery days.
                Color pops more in person.
              </p>
              <p className="mt-3 text-[11px] tracking-wider text-nike-grey uppercase">
                Maya · Verified Buyer
              </p>
            </li>
          </ul>
        </section>

        {/* Sticky buy / notify bar — always on screen after picking a size */}
        <div className="fixed bottom-0 left-1/2 z-10 w-full max-w-93.75 -translate-x-1/2 border-t border-nike-border bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm">
          {alertMessage ? (
            <p
              role="status"
              className="mb-2 rounded-md bg-nike-light px-3 py-2 text-center text-xs leading-5 text-nike-black"
            >
              {alertMessage}
            </p>
          ) : null}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={cta.disabled}
              onClick={handleCta}
              className="h-15 flex-1 rounded-full bg-nike-black text-base font-medium text-white transition-opacity enabled:active:opacity-80 disabled:bg-nike-border disabled:text-nike-grey"
            >
              {cta.label}
            </button>
            <button
              type="button"
              aria-label="Favorite"
              className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full border border-nike-border bg-white"
            >
              <HeartIcon />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
