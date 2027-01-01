import Footer from "@/components/Footer";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "katex/dist/katex.min.css"
import "./syntax.css"
import "./site.css";

const sourceSerif = localFont({
  src: "./fonts/source-serif-4-latin.woff2",
  weight: "200 900",
  display: "swap",
  variable: "--font-source-serif",
  adjustFontFallback: "Times New Roman",
});

const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  preload: false,
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

const newsReader = localFont({
  src: "./fonts/newsreader-latin.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-newsreader-serif",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: "Dao Feng",
  description: "Dao Feng's personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${jetBrainsMono.variable} ${newsReader.variable} h-full antialiased`}
    >
      <head>
        <script id="center-home-strip" dangerouslySetInnerHTML={{ __html: `
          (() => {
            if (location.pathname !== "/") return;

            const observer = new MutationObserver(centerStrip);
            function centerStrip() {
              const section = document.getElementById("home-horizontal-strip");
              if (!section?.firstElementChild || getComputedStyle(section).overflowX !== "auto") return;
              observer.disconnect();
              if (section.initiallyCentered) return;
              section.scrollLeft = (section.scrollWidth - section.clientWidth) / 2;
              section.initiallyCentered = true;
            }

            observer.observe(document.documentElement, { childList: true, subtree: true });
            document.addEventListener("DOMContentLoaded", () => {
              centerStrip();
              observer.disconnect();
            }, { once: true });
          })();
        ` }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Footer />
      </body>
    </html>
  );
}
