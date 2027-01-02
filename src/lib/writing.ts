import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import {remark} from 'remark'
import { linkProps } from "./links";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype, { defaultHandlers } from "remark-rehype";
import rehypeKatex from "rehype-katex";
import { createLowlight } from "lowlight";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";


const inlineHighlighter = createLowlight({ javascript, python });
const writingDirectory = path.join(process.cwd(), "src/content/writing");

export type WritingPost = {
    slug: string;
    title: string;
    date: string;
    tags: string[];
    contentHtml: string;
};

export type WritingPostPreview = Omit<WritingPost, "contentHtml">;

export function getAllWritingPosts(): WritingPostPreview[]{
    const fileNames = fs.readdirSync(writingDirectory);

    const posts = fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.md/, '');
            const fullPath = path.join(writingDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8')
            const { data } = matter(fileContents);

            return {
                slug,
                title: String(data.title ?? "").trim() || slug,
                date: String(data.date ?? ''),
                tags: Array.isArray(data.tags) ? data.tags: [],
            };
        });
    return posts.sort((a, b) => {
        const aTime = new Date(a.date).getTime();
        const bTime = new Date(b.date).getTime();
        if (Number.isNaN(aTime)) return Number.isNaN(bTime) ? 0 : 1;
        if (Number.isNaN(bTime)) return -1;
        return bTime - aTime;
    });
}

export async function getWritingPostsBySlug(
    slug: string,
): Promise<WritingPost> {
    const fullPath = path.join(writingDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const {data, content} = matter(fileContents);

    const processedContent = await remark()
        .use(remarkGfm)
        .use(remarkMath)
        .use(remarkRehype, {
            footnoteLabelProperties: { className: ["mb-2", "text-base", "text-foreground"] },
            handlers: {
                inlineCode(state, node) {
                    const code = defaultHandlers.inlineCode(state, node);
                    const text = code.children[0];
                    if (text?.type !== "text") return code;

                    const detected = inlineHighlighter.highlightAuto(text.value);
                    // Short expressions like x=2 often score zero in both languages.
                    const result = detected.data?.language
                        ? detected
                        : inlineHighlighter.highlight("javascript", text.value);
                    code.properties.className = ["hljs"];
                    code.children = result.children.filter(child => child.type !== "doctype");
                    return code;
                },
                link(state, node) {
                    const anchor = defaultHandlers.link(state, node);
                    Object.assign(anchor.properties, linkProps(String(anchor.properties.href)));
                    return anchor;
                },
                linkReference(state, node) {
                    const anchor = defaultHandlers.linkReference(state, node);
                    if (!Array.isArray(anchor) && anchor.type === "element") {
                        Object.assign(anchor.properties, linkProps(String(anchor.properties.href)));
                    }
                    return anchor;
                },
            },
        })
        .use(rehypeKatex)
        .use(rehypeHighlight)
        .use(rehypeStringify)
        .process(content);
    const contentHtml = processedContent.toString();

    return {
        slug,
        title: String(data.title ?? "").trim() || slug,
        date:  String(data.date ?? ''),
        tags:  Array.isArray(data.tags) ? data.tags : [],
        contentHtml,
    };
}

export function getWritingSlugs() : string[] {
    const fileNames = fs.readdirSync(writingDirectory);

    return fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => fileName.replace(/\.md$/, ""));

}

export function formatPostDate(date: string){
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "";

    const month = new Intl.DateTimeFormat('en-US', {month:'short', timeZone:'UTC'}).format(parsedDate);
    const day = new Intl.DateTimeFormat('en-US', {day:'2-digit', timeZone:'UTC'}).format(parsedDate);
    const year = new Intl.DateTimeFormat('en-US', {year:'numeric', timeZone:'UTC'}).format(parsedDate);

    return `${month}. ${day}, ${year}`;
}

export function formatPostMonthDay(date: string) {
    const d = new Date(date);
    if (isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("en-US", {
        month: "2-digit", day: "2-digit", timeZone: "UTC",
    }).format(d);
}
