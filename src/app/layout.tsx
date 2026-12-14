import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ilham Suryana | Portfolio",
  description: "Web designer and fullstack developer based in Yogyakarta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
