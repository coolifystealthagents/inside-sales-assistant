import { MappedServiceBrief, NewPublishedService } from "../published-service-catalog";
import { publishedSlugs, serviceBriefs } from "../published-service-data";
import { handoffExamples } from "./handoff-examples";
import './role-guide.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceImagery } from '@/lib/site-imagery';
import { serviceBySlug } from '@/lib/content';
import { ContextImage } from '@/components/ContextImage';

export function generateStaticParams() { return [...site.services.map(({ slug }) => ({ slug })), ...publishedSlugs.map((slug) => ({ slug }))]; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const mapped = serviceBriefs[slug]; if (mapped) return {title:mapped.title, description:mapped.deliverable, alternates:{canonical:`https://insidesalesassistant.com/services/${slug}`}, openGraph:{title:mapped.title, description:mapped.deliverable, images:[{url:`https://insidesalesassistant.com${mapped.photo}`,alt:mapped.alt}]}};
  const service = serviceBySlug(slug);
  return service ? { title: service.name, description: service.short, alternates: { canonical: `/services/${service.slug}` } } : {};
}


export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const brief = serviceBriefs[slug]; if (brief && !brief.existing) return <main tabIndex={-1}><NewPublishedService service={brief} /></main>;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const image = serviceImagery[service.slug];
  const related = service.related.map(item => serviceBySlug(item)).filter(Boolean);

  const example = handoffExamples[service.slug];
  return <main className="role-guide">
    <div className="rg-top">
      <header className="rg-wrap rg-intro">
        <div className="rg-copy">
          <p className="rg-cap">Inside sales operations</p>
          <h1>{service.name}</h1>
          <p>{service.short}</p>
          <div className="rg-actions"><Link id={`cta-services-${service.slug}-bookcall`} className="rg-action" href="/contact-us">Scope sales support ↗</Link><Link className="rg-text-link" href="/services">Compare services</Link></div>
        </div>
        <figure className="rg-preview">
          <div className="rg-photo"><ContextImage image={brief ? { ...image, src: brief.photo, alt: brief.alt } : image} priority /></div>
          <figcaption><small>In practice</small><strong>{service.scenarios[0].title}</strong></figcaption>
        </figure>
      </header>
      <dl className="rg-wrap rg-facts">
        <div><dt>Best fit</dt><dd>Inside sales teams</dd></div>
        <div><dt>Starting input</dt><dd>{service.inputs[0]}</dd></div>
        <div><dt>First output</dt><dd>{service.deliverables[0]}</dd></div>
        <div><dt>Review owner</dt><dd>Sales owner</dd></div>
      </dl>
    </div>
    <nav aria-label="Service sections" className="rg-menu"><div className="rg-wrap">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a>{example && <a href="#example">Example handoff</a>}<a href="#faq">Questions</a><a href="#related">Related</a>
    </div></nav>
    <section id="overview" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Role fit</p><h2>Where sales work stalls</h2></div><div><p><strong>{service.audience}</strong></p><p>{service.problem}</p></div>
    </section>
    <section id="scope" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Role scope</p><h2>What the work includes</h2></div><div className="rg-panels">
        <article className="rg-panel"><h3>What your team provides</h3><ul className="rg-list">{service.inputs.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>Assistant responsibilities</h3><ul className="rg-list">{service.tasks.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>What your team receives</h3><ul className="rg-list">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
    <section id="workflow" className="rg-band rg-dark ">
      <div className="rg-wrap"><div className="rg-head"><p className="rg-cap">Working sequence</p><h2>From assignment to sales handoff</h2></div><ol className="rg-steps">{service.workflow.map(step => <li key={step}>{step}</li>)}</ol><p className="rg-note">Illustrative workflow, not a performance chart or measured result.</p></div>
    </section>
    <section id="controls" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Quality controls</p><h2>How the work is checked</h2></div><div className="rg-two"><article><h3>Before handoff</h3><ul className="rg-list">{service.qualityControls.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>Decision boundaries</h3><ul className="rg-list">{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </section>
    <section id="scenarios" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Operating scenarios</p><h2>On the sales floor</h2></div><div className="rg-cases">{service.scenarios.map(item => <article className="rg-case" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
    </section>
    {example && <>
      <section id="example" className="rg-wrap rg-band">
        <div className="rg-head">
          <p className="rg-cap">Example handoff</p>
          <h2>{example.title}</h2>
        </div>
        <div className="rg-panels">
          <article className="rg-panel"><h3>What comes in</h3><p>{example.request}</p></article>
          <article className="rg-panel"><h3>What the assistant does</h3><p>{example.action}</p></article>
          <article className="rg-panel"><h3>What your team receives</h3><p>{example.handoff}</p></article>
        </div>
      </section>
      <section className="rg-wrap rg-band rg-lead">
        <div className="rg-head"><p className="rg-cap">Ongoing work</p><h2>Keeping the queue current</h2></div>
        <div className="rg-two">
          <div><h3>During each shift</h3><p>{example.routine}</p></div>
          <div><h3>At the team review</h3><p>{example.review}</p></div>
        </div>
      </section>
    </>}
    <section id="faq" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Frequently asked questions</p><h2>Before you get started</h2></div><div className="rg-questions">{service.faq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
    </section>
    <section id="related" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Related services</p><h2>Adjacent services</h2></div><div className="rg-related">{related.map(item => item && <Link key={item.slug} href={`/services/${item.slug}`}><strong>{item.name} ↗</strong><span>{item.short}</span></Link>)}</div>
    </section>
<section className="rg-end"><div className="rg-wrap"><h2>Which sales queue needs an owner?</h2><Link className="rg-action" id={`cta-services-${service.slug}-consultation`} href="/contact-us">Plan a free consultation ↗</Link></div></section>

      <MappedServiceBrief slug={slug} />
</main>;
}
