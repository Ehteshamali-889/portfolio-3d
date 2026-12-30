import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Ehtesham Ali, software engineer";
const description =
  "Web products, mobile apps, AI agents and healthcare integrations. Founder of KnowWhatSell and Hijabi UGC.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/knowwhatsell.jpg"] },
};
export const viewport: Viewport = { themeColor: "#2231b8" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
