import katex from "katex";

export default function Formula({ tex, display = false }: { tex: string; display?: boolean }) {
  const Tag = display ? "div" : "span";
  const html = katex.renderToString(tex, { displayMode: display });
  return <Tag dangerouslySetInnerHTML={{ __html: html }} />;
}
