"use client";

import { linkProps } from "@/lib/links";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

function StripLink({ href, children, heading = false }: { href: string; children: string; heading?: boolean }) {
  const colors = heading ? "text-zinc-500 hover:text-foreground focus-visible:text-foreground" : "hover:text-zinc-500";

  return (
    <Link
      {...linkProps(href)}
      className={`block wrap-anywhere transition-colors pointer-coarse:min-h-8 pointer-coarse:content-center pointer-coarse:touch-manipulation pointer-coarse:active:opacity-70 ${colors}`}
    >
      {heading ? (
        <span className="relative inline-block">
          {children}
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="absolute top-1/2 left-full ml-1 -translate-y-1/2 opacity-70 md:hidden [@media(hover:hover)]:hidden"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9 9 3M4 3h5v5" />
          </svg>
        </span>
      ) : children}
    </Link>
  );
}

export default function Home() {
  const horizontalSectionRef = useRef<(HTMLDivElement & { initiallyCentered?: boolean })>(null);

  useLayoutEffect(() => {
    const section = horizontalSectionRef.current;
    if (!section) return;

    if (!section.initiallyCentered) {
      section.scrollLeft = (section.scrollWidth - section.clientWidth) / 2;
      section.initiallyCentered = true;
    }

    function updateEdgeFades() {
      if (!section) return;
      const { scrollLeft, scrollWidth, clientWidth } = section;
      // Allow for fractional scroll offsets at the ends of the strip.
      section.style.setProperty("--strip-left-edge", scrollLeft > 1 ? "transparent" : "black");
      section.style.setProperty("--strip-right-edge", scrollWidth - clientWidth - scrollLeft > 1 ? "transparent" : "black");
    }

    updateEdgeFades();
    section.addEventListener("scroll", updateEdgeFades, { passive: true });
    const resizeObserver = new ResizeObserver(updateEdgeFades);
    resizeObserver.observe(section);
    if (section.firstElementChild) resizeObserver.observe(section.firstElementChild);

    return () => {
      section.removeEventListener("scroll", updateEdgeFades);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-start justify-between px-6 py-32 md:px-16 bg-background">

        {/* // wrap this in a div and then maybe add other sections to the right of it */}
        <Image
        className="dark:opacity-85 mb-8 h-auto w-[50px]"
        src = "/icons/FZAL1.png" // consider switching to svg
        alt="headshot"
        width={1220}
        height={400}
        sizes="50px"
        preload
        />
        
        <Image 
        className="dark:opacity-85 h-auto w-[102px]"
        src = "/images/Headshot.jpg"
        alt="headshot"
        width={898}
        height={1323}
        sizes="102px"
        preload
        />

        <div className="flex flex-col items-start gap-6 text-left">
          <h1 className="max-w-xs text-2xl font-semibold leading-10 tracking-tight text-foreground">
            Dao Feng
          </h1>

          <div className="h-4"/>

          {/* <p>
            <em>Writing code, usually for good reason.</em>
            <br />
            Building things for the terminal and iOS, tinkering with my development environment,
            and falling down the occasional research rabbit hole.
          </p> */}

          <p>
            I&apos;m a London-based Data Scientist at <a {...linkProps("https://www.aitis.co/")} className="transition-colors hover:text-zinc-500 focus-visible:text-zinc-500">Aitis</a>{" "}
            and an AI/ML Engineer at <a {...linkProps("https://4clabs.co/")} className="transition-colors hover:text-zinc-500 focus-visible:text-zinc-500">4C Labs</a>.
          </p>

          <p>
            Previously, I developed financial data pipelines at <a {...linkProps("https://velominati.ai")} className="transition-colors hover:text-zinc-500 focus-visible:text-zinc-500">Velo</a>,
            worked as a Research Consultant at <a {...linkProps("https://emeraldhealthclinic.co.uk")} className="transition-colors hover:text-zinc-500 focus-visible:text-zinc-500">Emerald Health</a>,
            and built frontend experiences at <a {...linkProps("https://www.huzzle.com/")} className="transition-colors hover:text-zinc-500 focus-visible:text-zinc-500">Huzzle</a>. My academic background is in statistics
            with specializations in medical statistics with experimental design for clinical trials.
            I hold a BSc in Applied Statistics and an MSc in Data Science.
            {/* I am an associate statistician chartered by the RSS */}
          </p>

          <p>
            My current research explores computer vision, novel attention mechanisms, and explainable AI,
            with applications in coronary artery disease diagnosis and the wider medical domain.
          </p>

          <p>
            Away from the keyboard, I enjoy city walks around London with my Fujifilm X100F
            and spending evenings in jazz bars.
          </p>

          <p className="mx-auto mt-4 text-center">
            * * *
          </p>

          <div className="h-10"/>

        </div>

        <div id="home-horizontal-strip" ref={horizontalSectionRef} className="w-full overflow-x-auto
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        [-webkit-mask-image:linear-gradient(to_right,var(--strip-left-edge,transparent),black_2rem,black_calc(100%_-_2rem),var(--strip-right-edge,transparent))]
        [mask-image:linear-gradient(to_right,var(--strip-left-edge,transparent),black_2rem,black_calc(100%_-_2rem),var(--strip-right-edge,transparent))]
        ">
        <div className="grid min-w-[576px] grid-cols-3 max-md:[&>div]:px-8 md:min-w-[720px]">
          <div className="text-center">
            <StripLink href="https://github.com/zian-feng?tab=repositories" heading>[ building ]</StripLink>
            <br />
            <StripLink href="https://github.com/zian-feng/vv">vv</StripLink>
            <StripLink href="https://github.com/zian-feng/ark">ark</StripLink>
            <StripLink href="#">mks</StripLink>
          </div>

          <div className="text-center">
            <StripLink href="/research" heading>[ research ]</StripLink>
            <br />
            <StripLink href="/research">4c-auto</StripLink>
            <StripLink href="/research">visnr</StripLink>
            <StripLink href="/research/mnli">mnli</StripLink>
          </div>

          <div className="text-center">
            <StripLink href="/writing" heading>[ writing ]</StripLink>
            <br />
            <StripLink href="#">devlog 1</StripLink>
            <StripLink href="#">why do we use vv</StripLink>
            <StripLink href="#">designing ark</StripLink>
          </div>
        
        </div>
        </div>
        

        <br></br>

        <p className="mx-auto mt-10 text-center">
            * * *
          </p>


        <div className="mt-8 flex flex-col gap-4">
          <span>[ contact ]</span>
          <span>hey [ at ] daofeng [dot] ca</span>
        </div>

      </main>
    </div>
  );
}
