import Footer from "@/components/Footer";
import type { Metadata } from "next";
import {Source_Serif_4, JetBrains_Mono, Newsreader} from "next/font/google"
import "katex/dist/katex.min.css"
import "highlight.js/styles/github-dark.css"
import "./site.css";

const sourceSerif = Source_Serif_4({
  display: "optional",
  variable: "--font-source-serif",
  subsets: ["latin"]
});

const jetBrainsMono = JetBrains_Mono({
  display: "optional",
  variable: "--font-jetbrains-mono",
  subsets: ["latin"]
});

const newsReader = Newsreader({
  display: "optional",
  variable: "--font-newsreader-serif",
  subsets: ["latin"]
})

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
