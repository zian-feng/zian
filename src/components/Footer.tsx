import FooterEyes from "./FooterEyes";
import { linkProps } from "@/lib/links";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-3xl font-sans px-6 pb-8 md:px-16">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 max-[20rem]:grid-cols-1 max-[20rem]:justify-items-center">
        <p className="text-sm opacity-50">© {new Date().getFullYear()} Dao Feng</p>

        <FooterEyes />

        <div className="flex justify-self-end max-[20rem]:justify-self-center items-center gap-4 [&>a]:-m-2 [&>a]:p-2">
          <a
            {...linkProps("https://github.com/zian-feng")}
            aria-label="github"
            className="opacity-50 transition-opacity hover:opacity-80"
          >
            <Image alt="" width={16} height={16} src="/icons/socials-github-dark.svg" className="size-4 object-contain invert dark:invert-0"/>
          </a>

          <a
            {...linkProps("https://www.linkedin.com/in/daofeng/")}
            aria-label="linkedin"
            className="opacity-50 transition-opacity hover:opacity-80"
          >
            <Image alt="" width={16} height={16} src="/icons/socials-linkedin.svg" className="size-4 object-contain invert dark:invert-0"/>
          </a>

          <a
            {...linkProps("https://x.com/daofeng24")}
            aria-label="twitter"
            className="opacity-50 transition-opacity hover:opacity-80"
          >
            <Image alt="" width={16} height={16} src="/icons/socials-x-dark.svg" className="size-4 object-contain invert dark:invert-0"/>
          </a>

          <a
            {...linkProps("https://bsky.app/profile/zianfeng.bsky.social")}
            aria-label="bsky"
            className="opacity-50 transition-opacity hover:opacity-80"
          >
            <Image alt="" width={16} height={16} src="/icons/socials-bsky.svg" className="size-4 object-contain invert dark:invert-0"/>
          </a>
        </div>
      </div>
    </footer>
  );
}
