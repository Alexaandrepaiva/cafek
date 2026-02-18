import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "cafek",
  description:
    "Investment report analysis, valuation modeling, and scenario strategy planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
