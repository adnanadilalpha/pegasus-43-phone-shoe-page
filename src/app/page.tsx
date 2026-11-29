import ShoePage from "@/components/ShoePage";
import type { SizeSku } from "@/types/size";
import sizes from "@/data/sizes.json";

export default function Home() {
  return <ShoePage sizes={sizes as SizeSku[]} />;
}
