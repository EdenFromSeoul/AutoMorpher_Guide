import type { DocMeta } from "@/lib/content";
import { groupDocs } from "@/lib/content";
import { BASE_PATH, type Language } from "@/lib/site";

function DocTree({ items, lang, activeSlug, parent }: { items: DocMeta[]; lang: Language; activeSlug: string; parent?: string }) {
  const children = items.filter((doc) => doc.parent === parent);
  if (!children.length) return null;
  return (
    <ul className={parent ? "doc-subpages" : undefined}>
      {children.map((doc) => (
        <li key={doc.slug}>
          <a
            href={`${BASE_PATH}/${lang}/docs/${doc.slug}/`}
            aria-current={activeSlug === doc.slug ? "page" : undefined}
          >
            {doc.title}
          </a>
          <DocTree items={items} lang={lang} activeSlug={activeSlug} parent={doc.slug} />
        </li>
      ))}
    </ul>
  );
}

export function DocSidebar({ docs, lang, activeSlug }: { docs: DocMeta[]; lang: Language; activeSlug: string }) {
  return (
    <nav className="doc-sidebar" aria-label="문서 탐색">
      <a className="sidebar-home" href={`${BASE_PATH}/${lang}/`}>← きせった (Kisetter) 홈</a>
      {groupDocs(docs).map(([category, items]) => (
        <section key={category}>
          <h2>{category}</h2>
          <DocTree items={items} lang={lang} activeSlug={activeSlug} />
        </section>
      ))}
    </nav>
  );
}
