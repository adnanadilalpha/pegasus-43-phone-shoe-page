import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nike Pegasus 43 | Black/White-Volt",
  description:
    "Nike Pegasus 43 phone product page — Black/White-Volt, $140, full size grid.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
