import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArticleToc } from '@/components/ArticleToc';
import { ScrollToTop } from '@/components/ScrollToTop';
import { assignHeadingIds } from '@/lib/article-toc';
import type { December29BlogPost } from '@/lib/december29-blog';
import { site } from '@/lib/site';

const LINK_PATTERN = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)/g;
const INTERNAL_HOST = 'insidesalesassistant.com';

function renderParagraph(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  LINK_PATTERN.lastIndex = 0;
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const label = match[1];
    const url = match[2];
    if (url.startsWith('/')) {
      nodes.push(<Link key={`link-${key++}`} href={url}>{label}</Link>);
    } else {
      try {
        const parsed = new URL(url);
        const internal = parsed.hostname === INTERNAL_HOST || parsed.hostname === `www.${INTERNAL_HOST}`;
        if (internal) {
          nodes.push(<Link key={`link-${key++}`} href={`${parsed.pathname}${parsed.search}${parsed.hash}`}>{label}</Link>);
        } else {
          nodes.push(<a key={`link-${key++}`} href={url} rel="noopener noreferrer">{label}</a>);
        }
      } catch {
        nodes.push(text.slice(match.index, match.index + match[0].length));
      }
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Banner({ eyebrow, heading, cta }: { eyebrow: string; heading: string; cta: string }) {
  return (
    <div className="dec15-banner owner-sheet-banner" data-article-banner>
      <div className="article-banner-panel">
        <p className="dec15-banner__eyebrow">{eyebrow}</p>
        <p className="dec15-banner__heading">{heading}</p>
        <Link className="dec15-banner__button owner-sheet-banner-button" data-banner-cta href="/contact-us">{cta}</Link>
      </div>
    </div>
  );
}

function referenceHref(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === INTERNAL_HOST || parsed.hostname === `www.${INTERNAL_HOST}`) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }
  } catch {}
  return url;
}

const displayDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${date.slice(0, 10)}T00:00:00Z`));

export function December29BlogArticle({ post }: { post: December29BlogPost }) {
  const headingInputs = [
    ...post.sections.flatMap((section) => [
      { level: 2 as const, text: section.heading },
      ...(section.subsections ?? []).map((sub) => ({ level: 3 as const, text: sub.heading })),
    ]),
    { level: 2 as const, text: 'Common questions answered' },
    ...post.faq.map((item) => ({ level: 3 as const, text: item.q })),
  ];
  const headings = assignHeadingIds(headingInputs);
  const ids = headings.map((heading) => heading.id);
  let cursor = 0;
  const nextId = () => ids[cursor++];
  const faqStart = post.sections.reduce((total, section) => total + 1 + (section.subsections?.length ?? 0), 0);
  const faqHeadingId = ids[faqStart];
  const faqIds = ids.slice(faqStart + 1, faqStart + 1 + post.faq.length);

  return (
    <main className="dec15-article">
      <ScrollToTop />
      <header className="dec15-hero owner-split-hero">
        <div className="dec15-hero__copy">
          <p className="eyebrow">Home / Blog / {post.category}</p>
          <h1>{post.title}</h1>
          <p className="dec15-hero__description">{post.description}</p>
          <p className="meta">
            {site.name} Editorial Team · Published{' '}
            <time dateTime={post.publishedAt.slice(0, 10)}>{displayDate(post.publishedAt)}</time> · {post.readTime}
          </p>
        </div>
        {post.thumbnail && (
          <img className="dec15-hero__image" src={post.thumbnail} width={1200} height={630} alt={post.title} />
        )}
      </header>

      <section className="content-wrap dec15-layout">
        <aside className="dec15-rail" data-article-sidebar aria-label="Article guide and next step">
          <ArticleToc headings={headings} defaultOpen closeOnNavigate={false} />
          <div className="dec15-side-card">
            <p className="eyebrow">A practical next step</p>
            <h3>Give your reps cleaner lists and easier handoffs.</h3>
            <Link className="button primary dec15-side-button" href="/contact-us">Schedule a free call</Link>
          </div>
        </aside>

        <div className="dec15-main">
          <article className="prose dec15-body" data-article-body>
            {post.sections.map((section, sectionIndex) => {
              const sectionId = nextId();
              const subIds = (section.subsections ?? []).map(() => nextId());
              return (
                <section key={sectionId}>
                  <h2 id={sectionId}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderParagraph(paragraph)}</p>
                  ))}
                  {section.listItems && section.listItems.length > 0 && (
                    <ul>
                      {section.listItems.map((item) => (
                        <li key={item}>{renderParagraph(item)}</li>
                      ))}
                    </ul>
                  )}
                  {(section.subsections ?? []).map((sub, subIndex) => {
                    const tableHere = post.table && post.table.afterHeading === sub.heading ? post.table : null;
                    return (
                      <div key={subIds[subIndex]}>
                        <h3 id={subIds[subIndex]}>{sub.heading}</h3>
                        {sub.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{renderParagraph(paragraph)}</p>
                        ))}
                        {sub.listItems && sub.listItems.length > 0 && (
                          <ul>
                            {sub.listItems.map((item) => (
                              <li key={item}>{renderParagraph(item)}</li>
                            ))}
                          </ul>
                        )}
                        {tableHere && (
                          <div className="dec15-table-wrap">
                            <table className="dec15-table" aria-label={tableHere.afterHeading}>
                              <colgroup>
                                <col className="dec15-col-tool" />
                                <col className="dec15-col-job" />
                                <col className="dec15-col-features" />
                                <col className="dec15-col-price" />
                              </colgroup>
                              <thead>
                                <tr>
                                  {tableHere.headers.map((header) => (
                                    <th key={header} scope="col">{header}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {tableHere.rows.map((row) => (
                                  <tr key={row[0]}>
                                    {row.map((cell, cellIndex) =>
                                      cellIndex === 0 ? (
                                        <th key={cellIndex} scope="row">{cell}</th>
                                      ) : (
                                        <td key={cellIndex}>{cell}</td>
                                      )
                                    )}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {sectionIndex === 0 && (
                    <Banner
                      eyebrow="Team handoffs"
                      heading="Keep every meeting handoff clear from first call to close."
                      cta="Book a free consultation"
                    />
                  )}
                  {sectionIndex === 2 && (
                    <Banner
                      eyebrow="Steady follow-up"
                      heading="Build a simple prospecting rhythm your reps can keep."
                      cta="Book a free consultation"
                    />
                  )}
                </section>
              );
            })}

            <h2 id={faqHeadingId}>Common questions answered</h2>
            {post.faq.map((item, index) => {
              const qId = faqIds[index];
              return (
                <div key={qId}>
                  <h3 id={qId}>{item.q}</h3>
                  {item.a.split('\n\n').map((answer) => (
                    <p key={answer}>{renderParagraph(answer)}</p>
                  ))}
                </div>
              );
            })}

            <Banner
              eyebrow="Next step"
              heading="Turn your prospecting tools into a steady pipeline."
              cta="Book a free consultation"
            />

            {post.references && post.references.length > 0 && (
              <section className="dec15-references" aria-label="References">
                <h2>References</h2>
                <ul>
                  {post.references.map((reference) => (
                    <li key={reference.url}>
                      <a href={referenceHref(reference.url)} rel="noopener noreferrer">{reference.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </section>
    </main>
  );
}
