import Image from "next/image";
import Link from "next/link"
import { notFound } from "next/navigation";
import { getWritingPostsBySlug, getWritingSlugs, formatPostDate} from "@/lib/writing";

type writingPostPageProps = {
    params: Promise<{slug: string;}>;
};

export function generateStaticParams(){
    return getWritingSlugs().map((slug) => ({slug}));
}

export async function generateMetadata({ params } : writingPostPageProps){
    const { slug } = await params;

    try{
        const post = await getWritingPostsBySlug(slug);

        return{
            title: post.title,
        };
        } catch{
            return{
                title : "Writing",
            };
    }
}

export default async function WritingPostPage({params,}: writingPostPageProps){
    const {slug} = await params;

    let post;

    try{
        post = await getWritingPostsBySlug(slug);
    } catch{
        notFound();
    }

    const formattedDate = formatPostDate(post.date);

    return(
        <main className="flex-1 w-full bg-background text-foreground">
            <article className="relative mx-auto w-full max-w-3xl bg-background px-6 pt-16 pb-[20svh] md:px-16 md:pb-[25svh]">
                <Link
                    href="/writing"
                    className="mb-4 inline-flex items-center gap-1 text-sm italic text-zinc-500 transition-colors hover:text-foreground lg:absolute lg:right-[calc(100%+3rem)] lg:top-20 lg:mb-0"
                >
                    <Image src="/icons/chevron-left.svg" alt="" width={16} height={16} className="dark:invert" />
                    writing
                </Link>
                <h1 className="mt-4 font-serif text-xl font-semibold tracking-tight [overflow-wrap:anywhere]">
                    {post.title}
                </h1>
                
                {formattedDate && (
                    <time className="font-serif text-sm text-zinc-500">
                        {formattedDate}
                    </time>
                )}

                <div 
                    className="mt-10 leading-8 [&>:not(.katex-display)+:not(.katex-display)]:mt-6 [&_code]:font-mono
                    [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-zinc-100
                    [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5
                    [&_:not(pre)>code]:text-[0.9em] [&_:not(pre)>code]:[overflow-wrap:anywhere]
                    dark:[&_:not(pre)>code]:bg-zinc-800
                    [&_.footnotes]:pt-4 [&_.footnotes]:text-sm [&_.footnotes]:leading-6 [&_.footnotes]:text-foreground/70
                    [&_.footnotes_ol]:list-decimal [&_.footnotes_ol]:pl-5 [&_.footnotes_li]:scroll-mt-12
                    [&_[data-footnote-ref]]:scroll-mt-12 [&_[data-footnote-ref]]:px-0.5
                    [&_[data-footnote-ref]]:hover:underline [&_.data-footnote-backref]:hover:text-foreground
                    [&_pre]:overflow-x-auto [&_pre]:rounded-md
                    [&_pre]:bg-zinc-100 dark:[&_pre]:bg-[#18181b] [&_pre]:p-4 [&_pre]:text-sm"
                    dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                />
            </article>
        </main>
    );
}
