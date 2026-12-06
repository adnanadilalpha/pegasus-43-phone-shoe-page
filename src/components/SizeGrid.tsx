"use client";

import type { SizeSku } from "@/types/size";
import { cn } from "@/lib/cn";
import { isLowStock, isSoldOut } from "@/lib/stock";

type SizeGridProps = {
  sizes: SizeSku[];
  selectedSku: string | null;
  onSelect: (sku: string) => void;
};

export default function SizeGrid({
  sizes,
  selectedSku,
  onSelect,
}: SizeGridProps) {
  return (
    <section data-testid="size-grid" className="px-6 pt-5">
      <div className="mb-3.5 flex items-baseline justify-between gap-3">
        <h2 className="text-base font-medium">Select Size</h2>
        <div className="flex items-baseline gap-3 text-sm">
          <span className="text-nike-grey">True to size</span>
          <button
            type="button"
            className="text-nike-black underline decoration-nike-black/40 underline-offset-4"
          >
            Size Guide
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {sizes.map((size) => {
          const soldOut = isSoldOut(size);
          const lowStock = isLowStock(size);
          const isSelected = selectedSku === size.sku;

          return (
            <button
              key={size.sku}
              type="button"
              data-testid={soldOut ? "size-button-sold-out" : "size-button"}
              onClick={() => onSelect(size.sku)}
              aria-pressed={isSelected}
              aria-label={`${size.size_label}${soldOut ? ", sold out" : lowStock ? ", low stock" : ""}`}
              className={cn(
                "relative flex min-h-11 flex-col items-center justify-center overflow-hidden border px-1 py-2 text-center",
                "text-xs leading-tight font-medium tracking-tight",
                soldOut
                  ? "border-nike-border bg-white text-nike-grey/70"
                  : "border-transparent bg-nike-light text-nike-black hover:border-nike-black",
                isSelected && "border-nike-black bg-white",
              )}
            >
              <span className="relative z-1 px-0.5">{size.size_label}</span>
              {soldOut ? (
                <span className="relative z-1 mt-0.5 text-[10px] font-semibold tracking-wide text-nike-grey uppercase">
                  Sold out
                </span>
              ) : null}
              {soldOut ? (
                <span aria-hidden className="size-sold-out-slash" />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
