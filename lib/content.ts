import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { filterEnabledDocs, isDocDisabled } from "./doc-status";
import { BASE_PATH, VERSION, type Language } from "./site";

export type TocItem = { depth: number; id: string; text: string };
export type DocMeta = {
  title: string;
  slug: string;
  category: string;
  description: string;
  order: number;
  version?: string;
  headerNote?: string;
  parent?: string;
  layout?: string;
};
export type Doc = DocMeta & {
  markdown: string;
  html: string;
  toc: TocItem[];
  plainText: string;
};

export type SearchIndexItem = {
  id: string;
  title: string;
  slug: string;
  anchor?: string;
  category: string;
  description: string;
  plainText: string;
  documentTitle?: string;
};

const CONTENT_ROOT = path.join(/* turbopackIgnore: true */ process.cwd(), "content");

function contentDirectory(lang: Language): string {
  const requested = path.join(CONTENT_ROOT, lang);
  if (
    fs.existsSync(requested) &&
    fs.readdirSync(requested).some((file) => file.endsWith(".md"))
  ) {
    return requested;
  }
  return path.join(CONTENT_ROOT, "ko");
}

function parseFrontmatter(source: string): { meta: DocMeta; markdown: string } {
  const normalizedSource = source.replace(/\r\n/g, "\n");
  const match = normalizedSource.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("Document frontmatter is missing.");

  const values: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^"|"$/g, "");
    values[key] = value;
  }

  return {
    meta: {
      title: values.title,
      slug: values.slug,
      category: values.category,
      description: values.description.replaceAll("{{VERSION}}", VERSION),
      order: Number(values.order),
      version: values.version,
      headerNote: values.headerNote,
      parent: values.parent,
      layout: values.layout,
    },
    markdown: match[2].trim(),
  };
}

function stripMarkdown(value: string): string {
  return value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function slugify(value: string): string {
  const normalized = stripMarkdown(value)
    .toLowerCase()
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return normalized || "section";
}

function transformAdmonitions(markdown: string): string {
  return markdown.replace(
    /^!!!\s+(\w+)\s+"([^"]+)"\n((?: {4}.*(?:\n|$))+)/gm,
    (_match, kind: string, title: string, body: string) => {
      const lines = body
        .split("\n")
        .map((line: string) => line.replace(/^ {4}/, ""))
        .filter(Boolean)
      const isList = lines.length > 0 && lines.every((line: string) => /^-\s+/.test(line));
      const content = isList
        ? `<ul>${lines.map((line: string) => `<li>${line.replace(/^-\s+/, "")}</li>`).join("")}</ul>`
        : `<p>${lines.join(" ")}</p>`;
      return `<aside class="admonition ${kind}"><strong>${title}</strong>${content}</aside>\n`;
    },
  );
}

function disableDisabledDocLinks(markdown: string): string {
  return markdown.replace(
    /\[([^\]]+)\]\(\.\.\/([^\s/)]+)\/?(#[^)]+)?\)/g,
    (match, label: string, slug: string) => (
      isDocDisabled(slug)
        ? `<span class="disabled-doc-link" aria-disabled="true">${label}</span>`
        : match
    ),
  );
}

function renderMarkdown(markdown: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const occurrences = new Map<string, number>();

  for (const line of markdown.split("\n")) {
    const match = line.match(/^(#{2,4})\s+(.+)$/);
    if (!match) continue;
    const text = stripMarkdown(match[2]);
    const base = slugify(text);
    const count = occurrences.get(base) ?? 0;
    occurrences.set(base, count + 1);
    toc.push({
      depth: match[1].length,
      id: count ? `${base}-${count + 1}` : base,
      text,
    });
  }

  const resolvedMarkdown = disableDisabledDocLinks(transformAdmonitions(markdown))
    .replaceAll("{{BASE_PATH}}", BASE_PATH)
    .replaceAll("{{VERSION}}", VERSION);
  let html = marked.parse(resolvedMarkdown, {
    async: false,
    gfm: true,
    breaks: false,
  }) as string;

  let headingIndex = 0;
  html = html.replace(/<h([234])>([\s\S]*?)<\/h\1>/g, (full, depth, inner) => {
    const item = toc[headingIndex++];
    if (!item) return full;
    return `<h${depth} id="${item.id}">${inner}<a class="heading-anchor" href="#${item.id}" aria-label="${item.text} 섹션 링크">#</a></h${depth}>`;
  });

  html = html
    .replaceAll("{{BASE_PATH}}", BASE_PATH)
    .replaceAll("{{VERSION}}", VERSION)
    .replace(
      /<a href="(https?:\/\/[^\"]+)"/g,
      '<a href="$1" target="_blank" rel="noreferrer"',
    )
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, "</table></div>");

  return { html, toc };
}

function readFigmaStudio(markup: string): { html: string; toc: TocItem[] } {
  const html = markup.replaceAll("{{BASE_PATH}}", BASE_PATH).replaceAll("{{VERSION}}", VERSION);
  const headings = Array.from(html.matchAll(/<h([234])\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g), ([, depth, id, label]) => ({
    depth: Number(depth),
    id,
    text: stripFigmaText(label),
  }));
  const toc: TocItem[] = [];
  for (let index = 0; index < headings.length; index++) {
    const heading = headings[index];
    const next = headings[index + 1];
    if (/^\d+\.$/.test(heading.text) && next?.depth === heading.depth && !/^\d+\.$/.test(next.text)) {
      toc.push({ ...next, text: `${heading.text} ${next.text}` });
      index++;
    } else {
      toc.push(heading);
    }
  }
  return { html, toc };
}

function stripFigmaText(html: string) {
  const characters: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#160": " " };
  return html
    .replace(/<\/?(?:div|p|h[1-4]|li|ul|ol|br)\b[^>]*>/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|#160);/g, (full, name: string) => characters[name] ?? full)
    .replace(/\s+/g, " ")
    .trim();
}


function readDocsFromDirectory(directory: string): Doc[] {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const source = fs.readFileSync(path.join(directory, file), "utf8");
      const { meta, markdown } = parseFrontmatter(source);
      const { html, toc } = meta.layout === "figma-studio" ? readFigmaStudio(markdown) : renderMarkdown(markdown);
      return {
        ...meta,
        markdown,
        html,
        toc,
        plainText: meta.layout === "figma-studio" ? stripFigmaText(html) : stripMarkdown(markdown.replace(/^#{1,6}\s+/gm, "")),
      };
    });
}

function readDocs(lang: Language): Doc[] {
  const fallbackDirectory = path.join(CONTENT_ROOT, "ko");
  const requestedDirectory = path.join(CONTENT_ROOT, lang);
  const fallbackDocs = readDocsFromDirectory(fallbackDirectory);

  if (
    lang === "ko" ||
    !fs.existsSync(requestedDirectory) ||
    !fs.readdirSync(requestedDirectory).some((file) => file.endsWith(".md"))
  ) {
    return fallbackDocs.sort((a, b) => a.order - b.order);
  }

  const merged = new Map(fallbackDocs.map((doc) => [doc.slug, doc]));
  for (const doc of readDocsFromDirectory(requestedDirectory)) {
    merged.set(doc.slug, doc);
  }
  return [...merged.values()].sort((a, b) => a.order - b.order);
}

export function getDocs(lang: Language): Doc[] {
  return filterEnabledDocs(readDocs(lang), lang);
}

export function getDoc(lang: Language, slug: string): Doc | undefined {
  return getDocs(lang).find((doc) => doc.slug === slug);
}

function getSearchSections(doc: Doc): SearchIndexItem[] {
  const sections: SearchIndexItem[] = [];
  const lines = doc.markdown.split("\n");
  let tocIndex = 0;
  let active: { item: TocItem; lines: string[] } | undefined;

  const flush = () => {
    if (!active || /^[\s\[\]—―─-]+$/u.test(active.item.text)) return;
    const plainText = stripMarkdown(active.lines.join("\n"))
      .replace(/\s+/g, " ")
      .trim();
    const description = plainText
      ? `${plainText.slice(0, 180)}${plainText.length > 180 ? "…" : ""}`
      : doc.description;
    sections.push({
      id: `${doc.slug}#${active.item.id}`,
      title: active.item.text,
      slug: doc.slug,
      anchor: active.item.id,
      category: doc.category,
      description,
      plainText,
      documentTitle: doc.title,
    });
  };

  for (const line of lines) {
    if (/^#{2,4}\s+/.test(line)) {
      flush();
      const item = doc.toc[tocIndex++];
      active = item ? { item, lines: [] } : undefined;
      continue;
    }
    active?.lines.push(line);
  }
  flush();
  return sections;
}

export function getSearchIndex(lang: Language): SearchIndexItem[] {
  return getDocs(lang).flatMap((doc) => [
    {
      id: doc.slug,
      title: doc.title,
      slug: doc.slug,
      category: doc.category,
      description: doc.description,
      plainText: doc.plainText,
    },
    ...getSearchSections(doc),
  ]);
}

export function groupDocs(docs: DocMeta[]) {
  const groups = new Map<string, DocMeta[]>();
  for (const doc of docs) {
    const list = groups.get(doc.category) ?? [];
    list.push(doc);
    groups.set(doc.category, list);
  }
  return [...groups.entries()];
}
