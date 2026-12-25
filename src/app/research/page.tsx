import Image from "next/image";
import Link from "next/link";
import { research } from "@/content/research";
import { linkProps } from "@/lib/links";
import styles from "./research.module.css";

export const metadata = { title: "[research] | Dao Feng", description: "selected research" };

export default function ResearchPage() {
  return (
    <main className="flex-1 w-full bg-background text-foreground">
      <section className="relative mx-auto w-full max-w-3xl px-6 py-20 md:px-16">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-1 text-sm italic text-zinc-500 dark:text-[#80808A] transition-colors hover:text-foreground lg:absolute lg:right-[calc(100%+3rem)] lg:top-20 lg:mb-0"
        >
          <Image src="/icons/chevron-left.svg" alt="" width={16} height={16} className="dark:invert" />
          index
        </Link>
        <h1 className="font-news text-xl font-normal tracking-tight">[ research ]</h1>

        <div className={`${styles.entries} mt-12`}>
          {research.map(({ year, entries }) => (
            <div
              key={year ?? "undated"}
              className="grid grid-cols-[3rem_minmax(0,1fr)] border-t border-zinc-200 md:grid-cols-[1fr_5fr] dark:border-zinc-800"
            >
              <h2 className="pt-4 text-sm leading-[21px] tabular-nums text-zinc-500 dark:text-[#80808A]">
                {year ?? "—"}
              </h2>
              <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {entries.map(({ id, title, institution, links }) => {
                  const href = links?.html || links?.pdf;
                  return (
                    <li
                      key={id}
                      id={id}
                      className="relative scroll-mt-8 py-4 transition-opacity duration-150"
                    >
                      <h3 className="wrap-anywhere text-[15px] leading-[21px] font-normal text-pretty">
                        {href ? (
                          <Link
                            {...linkProps(href)}
                            prefetch={false}
                            className="after:absolute after:inset-0 focus-visible:after:outline-2"
                          >
                            {title}
                          </Link>
                        ) : title}
                      </h3>
                      {institution && <p className="mt-1 text-sm text-zinc-500 dark:text-[#80808A]">{institution}</p>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
