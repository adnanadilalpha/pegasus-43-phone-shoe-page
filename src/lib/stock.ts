import type { SizeSku } from "@/types/size";

export function isSoldOut(size: SizeSku): boolean {
  return size.stock_status === "sold_out" || !size.in_stock;
}

export function isLowStock(size: SizeSku): boolean {
  return size.stock_status === "low_stock" && !isSoldOut(size);
}

export function getCtaState(selected: SizeSku | null): {
  label: string;
  disabled: boolean;
} {
  if (!selected) {
    return { label: "Select a Size", disabled: true };
  }
  if (isSoldOut(selected)) {
    return { label: "Notify Me", disabled: false };
  }
  return { label: "Add to Bag", disabled: false };
}

export function getShippingNote(selected: SizeSku | null): string {
  if (!selected) return "Free Shipping & 60-Day Free Returns";
  if (isSoldOut(selected)) {
    return "This size is sold out — tap Notify Me to get an alert when it’s back.";
  }
  if (isLowStock(selected)) {
    return "Just a few left in this size.";
  }
  return "Free Shipping & 60-Day Free Returns";
}
