import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Minimap from "./Minimap";
import styles from "./paper.module.css";

type Props = {
  paper: {
    title: string;
    institution: string;
    links: { pdf: string; code?: string };
  };
  author: string;
  department?: string;
  details?: ReactNode;
  sections: readonly (readonly [string, string])[];
  children: ReactNode;
};

export default function ResearchPaper({ paper, author, department, details, sections, children }: Props) {
  const { title, institution, links } = paper;
  return (
    <main className="relative mx-auto w-full max-w-3xl flex-1 px-6 pt-16 pb-[20svh] md:px-16">
      <header className="mb-10 grid grid-cols-[auto_1fr] items-center lg:mt-4 lg:grid-cols-1">
        <Link
          href="/research"
          className="inline-flex items-center gap-1 text-sm italic text-zinc-500 dark:text-[#80808A] transition-colors hover:text-foreground lg:absolute lg:right-[calc(100%+3rem)] lg:top-20"
        >
          <Image src="/icons/chevron-left.svg" alt="" width={16} height={16} className="dark:invert" />
          research
        </Link>
        <div className="col-span-full row-start-2 mt-10 text-center lg:row-start-1 lg:mt-0">
          <h1 className="font-news text-[1.375rem] leading-tight text-balance md:text-[1.625rem]">{title}</h1>
          <p className="mt-5 text-base">{author}</p>
          <p className="text-sm text-zinc-500 dark:text-[#80808A]">{institution}{department && <><br />{department}</>}{details && <><br />{details}</>}</p>
        </div>
        <div className="col-start-2 row-start-1 flex justify-end gap-4 text-sm text-zinc-500 dark:text-[#80808A] lg:col-start-1 lg:row-start-2 lg:mt-4 lg:justify-center">
          <a href={links.pdf} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">[ pdf ]</a>
          {links.code && <a href={links.code} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">[ code ]</a>}
        </div>
      </header>

      <Minimap sections={sections} />

      <article className={styles.paper}>
        {children}
      </article>
    </main>
  );
}
