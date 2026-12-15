import { serviceBySlug } from "@/lib/content";
import handoffs from "./additional-service-handoffs.json";
import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"meetings": "Meetings and team coordination", "outreach": "Prospecting and campaigns", "pipeline": "CRM and pipeline operations", "proposals": "Quotes, records and incentives"};
type ServiceHandoff = {
  heading: string;
  setup: string;
  review: string;
  question: string;
  answer: string;
  detail?: {
    steps: { title: string; description: string }[];
    example: string;
    questions: { question: string; answer: string }[];
  };
};
const additionalServiceHandoffs: Record<string, ServiceHandoff> = handoffs;
const catalog = Object.entries(serviceBriefs);
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="sales">
      <header className="sp-directory-heading">
        <h2>Choose a workflow across the pipeline</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image src={entry.photo} alt="" width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  const guide = service.guide;
  const related = guide?.related.flatMap((slug) => {
    const brief = serviceBriefs[slug];
    if (brief) return [{ slug, title: brief.title, description: brief.deliverable }];
    const original = serviceBySlug(slug);
    return original ? [{ slug, title: original.name, description: original.short }] : [];
  }) ?? [];

  return (
    <article className="role-guide isa-service-guide">
      <div className="rg-top">
        <header className="rg-wrap rg-intro">
          <div className="rg-copy">
            <p className="rg-cap">Inside sales operations</p>
            <h1>{service.title}</h1>
            <p>{service.deliverable}</p>
            <div className="rg-actions">
              <Link className="rg-action" href={contact}>Plan your workflow</Link>
              <Link className="rg-text-link" href="/services#service-directory">Compare services</Link>
            </div>
          </div>
          <figure className="rg-preview">
            <div className="rg-photo">
              <Image src={service.photo} alt={service.alt} fill priority sizes="(max-width: 800px) 100vw, 46vw" />
            </div>
            {guide && <figcaption><small>Starting scenario</small><strong>{guide.scenario.title}</strong></figcaption>}
          </figure>
        </header>
        {guide && (
          <dl className="rg-wrap rg-facts">
            <div><dt>Best fit</dt><dd>Inside sales teams</dd></div>
            <div><dt>Starting input</dt><dd>{guide.inputs[0]}</dd></div>
            <div><dt>First output</dt><dd>{service.deliverable}</dd></div>
            <div><dt>Review owner</dt><dd>Designated sales owner</dd></div>
          </dl>
        )}
      </div>

      <nav aria-label="Service sections" className="rg-menu">
        <div className="rg-wrap">
          {guide && <a href="#mapped-overview">Overview</a>}
          <a href="#mapped-handoff">Scope</a>
          <a href="#mapped-workflow">Workflow</a>
          {guide && <a href="#mapped-controls">Controls</a>}
          <a href="#mapped-example">Examples</a>
          <a href="#mapped-faq">Questions</a>
          {related.length > 0 && <a href="#mapped-related">Related</a>}
        </div>
      </nav>

      {guide && (
        <section id="mapped-overview" className="rg-wrap rg-band rg-lead">
          <div className="rg-head"><h2>Where sales work stalls</h2></div>
          <div><p>{guide.audience}</p></div>
        </section>
      )}

      <section id="mapped-handoff" className="rg-wrap rg-band">
        <div className="rg-head"><h2>What the work includes</h2></div>
        <div className="rg-panels">
          {guide && (
            <article className="rg-panel">
              <h3>Inputs and access</h3>
              <ul className="rg-list">{guide.inputs.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          )}
          <article className="rg-panel">
            <h3>Assistant responsibilities</h3>
            <ul className="rg-list">{service.workflow.map(({ title }) => <li key={title}>{title}</li>)}</ul>
          </article>
          <article className="rg-panel"><h3>What comes back to your team</h3><p>{service.deliverable}</p></article>
        </div>
      </section>

      <section id="mapped-workflow" className="rg-band rg-dark">
        <div className="rg-wrap">
          <div className="rg-head"><h2>Scope and working sequence</h2></div>
          <p>{service.intro}</p>
          <ol className="rg-steps">
            {service.workflow.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="mapped-controls" className="rg-wrap rg-band">
        <div className="rg-head"><h2>How the work is checked</h2></div>
        <div className="rg-two">
          {guide && (
            <article><h3>Before handoff</h3><ul className="rg-list">{guide.quality.map((item) => <li key={item}>{item}</li>)}</ul></article>
          )}
          <article><h3>Decision boundaries</h3><p>{service.owner}</p></article>
        </div>
      </section>

      <section id="mapped-example" className="rg-wrap rg-band">
        <div className="rg-head"><h2>{guide ? "Worked examples" : "A worked example"}</h2></div>
        <div className="rg-two">
          <article className="rg-panel"><p>{service.example}</p></article>
          {guide && <article className="rg-panel"><h3>{guide.scenario.title}</h3><p>{guide.scenario.description}</p></article>}
        </div>
      </section>

      <div className="rg-wrap"><ScopeExample id={service.title} /></div>

      <section id="mapped-faq" className="rg-wrap rg-band isa-guide-faq">
        <div className="rg-head"><p className="rg-cap">Frequently asked questions</p><h2>Questions before you start</h2></div>
        <div className="rg-questions">
          {service.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section id="mapped-related" className="rg-wrap rg-band">
          <div className="rg-head"><h2>Related services</h2></div>
          <div className="rg-related">
            {related.map(({ slug, title, description }) => (
              <Link key={slug} href={`/services/${slug}`}><strong>{title}</strong><span>{description}</span></Link>
            ))}
          </div>
        </section>
      )}

      <section className="rg-end" aria-labelledby="mapped-cta-title">
        <div className="rg-wrap">
          <div><h2 id="mapped-cta-title">Scope the first handoff</h2><p>{service.start}</p></div>
          <Link className="rg-action" href={contact}>Discuss this service</Link>
        </div>
      </section>
    </article>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service) {
    const handoff = additionalServiceHandoffs[slug];
    if (!handoff) return null;

    return (
      <article className="sp-service sp-existing" data-service-catalog="sales" aria-labelledby="additional-handoff-title">
        <section id="additional-handoff" className="sp-band">
          <h2 id="additional-handoff-title">{handoff.heading}</h2>
          <p>{handoff.setup}</p>
          <p>{handoff.review}</p>
        </section>
        {handoff.detail && (
          <>
            <section className="sp-band" aria-labelledby="additional-workflow-title">
              <h2 id="additional-workflow-title">How the handoff works</h2>
              <ol>
                {handoff.detail.steps.map(({ title, description }) => (
                  <li key={title}><strong>{title}</strong><p>{description}</p></li>
                ))}
              </ol>
            </section>
            <section className="sp-band sp-example" aria-labelledby="additional-example-title">
              <h2 id="additional-example-title">A worked example</h2>
              <p>{handoff.detail.example}</p>
            </section>
          </>
        )}
        <section className="sp-band sp-faq" aria-label="Service handoff questions">
          <details><summary>{handoff.question}</summary><p>{handoff.answer}</p></details>
          {handoff.detail?.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
      </article>
    );
  }
  if (!service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="sales" aria-label="Detailed service brief">
      <header className="sp-brief-heading"><h2>{service.title}</h2></header>
      <ServiceWorkflow service={service} />
    </article>
  );
}
import ScopeExample from "./ScopeExample";
