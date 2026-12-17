export function linkProps(href: string) {
    if (/^(?:https?:)?\/\//i.test(href)) {
        return { href, target: "_blank", rel: "noopener noreferrer" };
    }
    return { href };
}
