"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

export default function Home() {
  const horizontalSectionRef = useRef<(HTMLDivElement & { initiallyCentered?: boolean })>(null);

  useLayoutEffect(() => {
    const section = horizontalSectionRef.current;

    if (section && !section.initiallyCentered) {
      section.scrollLeft = (section.scrollWidth - section.clientWidth) / 2;
      section.initiallyCentered = true;
    }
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
        priority
        />
        
        <Image 
        className="dark:opacity-85 h-auto w-[102px]"
        src = "/images/Headshot.jpg"
        alt="headshot"
        width={898}
        height={1323}
        sizes="102px"
        priority
        />

        <div className="flex flex-col items-start gap-6 text-left">
          <h1 className="max-w-xs text-2xl font-semibold leading-10 tracking-tight text-foreground">
            Dao Feng
          </h1>

          <div className="h-4"/>

          <p>
            I'm a London-based Data Scientist @ AITIS and an AI Automations Engineer at 4C Labs.

            <br />
            <br />
            Previously, 

            
            I have worked on financial data pipelines @ <a href="https://velominati.ai"> Velo</a>.
            Research Consultant at <a href="https://emeraldhealthclinic.co.uk"> Emerald Health </a>,
            
            and a Frontend Engineer @ Huzzle.

            I was an applied statistician and specialized in medical statistics with experimental design for clinical trials. 
            I hold a BSc. in Applied Statistics and a MSc. in Data Science.
            {/* I am an associate statistician chartered by the RSS */}
            <br />
          </p>

          <p>
            Currently I am researching computer vision algorithms and novel attention mechanisms
            in application to diagnostics of coronary artery disease.
          </p>

          <p>
            When I am not working or writing code, I enjoy city walks around London with my Fujifilm X100F.
            I also like to visit jazz bars.
          </p>
      
          <p className="mx-auto mt-4 text-center">
            * * *
          </p>

          <div className="h-10"/>

        </div>

        <div id="home-horizontal-strip" ref={horizontalSectionRef} className="w-full overflow-x-auto
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
        [-webkit-mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%_-_2rem),transparent)]
        [mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%_-_2rem),transparent)]
        ">
        <div className="grid min-w-[576px] grid-cols-3 md:min-w-[720px]">
          <div className= "">
            <center>[ building ]</center>

              <center>
                <br/>
                <Link href="https://github.com/zian-feng/vv" className="block transition-colors hover:text-zinc-500">
                  vv
                </Link>
                <Link href="https://github.com/zian-feng/ark" className="block transition-colors hover:text-zinc-500">
                  ark
                </Link>
                <h1>mks</h1>
              </center>
          </div>
          
          <div className= "">
            <center>[ research ]</center> 
            <center>
              <br/>
              <h1>4c-auto</h1>
              <h1>visnr</h1>
              <h1>xra</h1>
            </center>
          </div>

          <div className= "">
            <Link href="/writing" className="transition-colors hover:text-zinc-500">
              <center>[ writing ]</center>
            </Link>
            
            <center>
              <br/>
              <h1>
                <Link href="" className="transition-colors hover:text-zinc-500">
                  devlog 1
                </Link>
              </h1>
              <h1>why do we use vv</h1>
            </center>
          
          </div>
        
        </div>
        </div>
        

        <br></br>

        <p className="mx-auto mt-4 text-center">
            * * *
          </p>


        <div className="flex flex-col mt-8">
          [ contact ] <br />

          hey [ at ] daofeng [dot] ca

        </div>

      </main>

      <footer className="w-full max-w-3xl px-6 pb-8 md:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="opacity-50">© 2026 Dao Feng</p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/zian-feng"
              target="_blank" //opens in new tab
              rel="noopener noreferrer"
              aria-label="github"
              className="opacity-50 transition-opacity hover:opacity-80"
            >
              <img src="/icons/socials-github-dark.svg" className="h-5 w-5 invert dark:invert-0"/>
            </a>

            <a
              href=""
              target="_blank" //opens in new tab
              rel="noopener noreferrer"
              aria-label="linkedin"
              className="opacity-50 transition-opacity hover:opacity-80"
            >
              <img src="/icons/socials-linkedin.svg" className="h-5 w-5 invert dark:invert-0"/>
            </a>

            <a
              href=""
              target="_blank" //opens in new tab
              rel="noopener noreferrer"
              aria-label="twitter"
              className="opacity-50 transition-opacity hover:opacity-80"
            >
              <img src="/icons/socials-x-dark.svg" className="h-5 w-5 invert dark:invert-0"/>
            </a>

            <a
              href="https://bsky.app/profile/zianfeng.bsky.social"
              target="_blank" //opens in new tab
              rel="noopener noreferrer"
              aria-label="bsky"
              className="opacity-50 transition-opacity hover:opacity-80"
            >
              <img src="/icons/socials-bsky.svg" className="h-5 w-5 invert dark:invert-0"/>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
