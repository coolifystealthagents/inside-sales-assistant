import { WorkflowExample } from './WorkflowExample';
import Image from 'next/image';
import Link from 'next/link';
import { serviceImagery } from '@/lib/site-imagery';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import { ArrowIcon, BarChartIcon, BranchingArrowsIcon, CalendarIcon, CheckIcon, ClipboardCheckIcon, DatabaseIcon, DocumentSearchIcon, PersonCheckIcon, ReplyMessageIcon, ShieldCheckIcon, SparkIcon, WorkflowDiagramIcon } from './Icons';
import { TestimonialsRail } from './TestimonialsRail';

const CTA = ({ id, children }: { id: string; children: React.ReactNode }) => <Link id={id} className="button primary" href="/contact-us">{children} <ArrowIcon /></Link>;

const featuredServices = [
  { slug: 'inbound-lead-routing', Icon: BranchingArrowsIcon },
  { slug: 'prospect-research', Icon: DocumentSearchIcon },
  { slug: 'crm-administration', Icon: DatabaseIcon },
  { slug: 'sales-follow-up', Icon: ReplyMessageIcon },
  { slug: 'meeting-coordination', Icon: CalendarIcon },
  { slug: 'pipeline-reporting', Icon: BarChartIcon },
];
const services = featuredServices.flatMap(({ slug, Icon }) => {
  const service = site.services.find(item => item.slug === slug);
  return service ? [{ service, Icon }] : [];
});

const inboundSteps = [
  { title: 'Inquiry lands', label: 'CRM intake', copy: 'The assistant checks the approved queue, captures the source and received time, and records the prospect’s stated request.' },
  { title: 'Owner is confirmed', label: 'CRM update', copy: 'A missing territory is routed to sales operations. After assignment, the assistant records the owner and any unresolved fields.' },
  { title: 'Approved follow-up goes out', label: 'Follow-up', copy: 'The assistant sends the approved acknowledgment, records the activity and reply, and routes questions that fall outside the template.' },
  { title: 'A meeting is coordinated', label: 'Scheduling', copy: 'Within approved calendar rules, the assistant confirms availability, records the meeting details, and prepares the context for the seller.' },
  { title: 'The seller owns the conversation', label: 'Sales handoff', copy: 'The seller receives the CRM record and meeting brief. The seller owns qualification and commercial follow-up; the assistant can track only assigned, approved next actions.' },
];

const engagementSteps = [
  { title: 'Map the workflow', copy: 'Describe one recurring queue, its current owner, and where work gets stuck.', Icon: WorkflowDiagramIcon },
  { title: 'Set the role boundary', copy: 'Agree the required fields, approved sources, access, reviewer, and escalation rules.', Icon: ShieldCheckIcon },
  { title: 'Match the support', copy: 'Review professionals whose strengths fit the work and communication needs.', Icon: PersonCheckIcon },
  { title: 'Review the first handoffs', copy: 'Compare completed work with your checklist, resolve exceptions, and adjust the scope with your owner.', Icon: ClipboardCheckIcon },
];

const homeFaqs = [
  ['What CRM access does an assistant need?', 'Access is set for the workflow you approve. Start with the minimum permissions needed for the queue, name the record owner and reviewer, and document which fields can be changed. Permission changes, merges, and ambiguous records follow your approval process.'],
  ['Who owns the lead and the customer relationship?', 'Your sales team retains lead ownership and commercial authority. The assistant can apply written routing rules, prepare the record, coordinate an approved next step, and route unclear ownership to the named sales or revenue operations owner.'],
  ['What reporting can the assistant provide?', 'Within your definitions, an assistant can prepare dated queue or pipeline views, check required fields, list outstanding next actions, and flag gaps or exceptions. Your managers own interpretation, forecast judgment, and decisions.'],
];

function Latest() {
  return <div className="article-grid">{blogPosts.slice(0, 3).map(post => <Link href={`/blog/${post.slug}`} className="article-card" key={post.slug}><span className="pill">{post.category}</span><h3>{post.title}</h3><p>{post.description}</p><span className="text-link">Read the guide <ArrowIcon /></span></Link>)}</div>;
}

export function HomePage() {
  return <main className="home design-signal">
    <section className="hero" aria-labelledby="home-heading">
      <div className="hero-copy">
        <p className="eyebrow">{site.eyebrow}</p>
        <h1 id="home-heading">{site.hero} <em>{site.heroAccent}</em></h1>
        <p className="hero-body">{site.heroBody}</p>
        <div className="hero-actions"><CTA id="cta-home-hero-bookcall">Request a discovery call</CTA><Link className="quiet-link" href="/services">Explore services</Link></div>
        <div className="hero-principles"><span><CheckIcon /> Clear task boundaries</span><span><CheckIcon /> Seller-owned decisions</span></div>
      </div>
      <div className="hero-visual"><Image src="/specialist-studio/cover.webp" alt="Headset on a cobalt-blue studio block" fill priority sizes="(max-width: 900px) 100vw, 52vw" /><div className="hero-label"><SparkIcon /><span>Research, records, and next steps kept in view.</span></div></div>
    </section>
    <WorkflowExample />

    <section className="signal-strip" aria-label="Inside sales workflow"><span>Prospecting support</span><span>CRM hygiene</span><span>Follow through</span><span>Pipeline visibility</span></section>

    <section className="home-audience" aria-label="Support shaped for">
      <span className="eyebrow">Built around your sales workflow</span>
      <div className="home-audience-list"><span>Sales leaders</span><span>Sales development teams</span><span>Revenue operations</span></div>
    </section>

    <section className="section services home-services" aria-labelledby="home-services-heading">
      <div className="home-section-intro"><p className="eyebrow">What you can delegate</p><h2 id="home-services-heading">Move the work between conversations.</h2><p>Give recurring preparation and coordination a clear owner while your sellers keep the customer decisions.</p></div>
      <div className="home-service-list">{services.map(({ service }) => <Link className="home-service-item" href={`/services/${service.slug}`} key={service.slug}><Image className="home-list-thumb" src={serviceImagery[service.slug].src} alt="" width={168} height={120} /><span className="home-service-copy"><strong>{service.name}</strong><small>{service.short}</small></span><ArrowIcon /></Link>)}</div>
      <Link className="text-link home-all-services" href="/services">View all services <ArrowIcon /></Link>
    </section>

    <section className="section home-example" aria-labelledby="home-example-heading">
      <div className="home-example-heading"><p className="eyebrow">One inbound request, made concrete</p><h2 id="home-example-heading">From CRM intake to a useful sales meeting.</h2><p>Illustrative example with fictional company and lead details. Your team defines the fields, access, timing, and routing rules.</p></div>
      <div className="home-example-layout">
        <article className="home-crm-card" aria-label="Fictional CRM record example">
          <div className="home-crm-top"><span>Example CRM record</span><span>Fictional data</span></div>
          <h3>Northstar Field Systems</h3><p className="home-crm-request">Inbound demo request · Website form</p>
          <dl><div><dt>Received</dt><dd>May 14 · 10:42 am</dd></div><div><dt>Request</dt><dd>Wants to discuss a field team rollout</dd></div><div><dt>Record status</dt><dd>Sales ops confirmed the owner</dd></div><div><dt>Follow-up</dt><dd>Approved acknowledgment logged</dd></div></dl>
          <div className="home-escalation"><strong>Routing exception, then release</strong><p>Territory was missing at intake. The assistant held follow-up, sent the record to sales ops, and logged the assigned owner before proceeding.</p></div>
        </article>
        <div className="home-example-flow">
          <ol>{inboundSteps.map(step => <li key={step.label}><span className="home-flow-label">{step.label}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>)}</ol>
          <p className="home-next-owner"><span>Follow-up owner</span><strong>Assistant: approved queue actions. Seller: customer and commercial follow-up.</strong><small>Sales operations resolves routing exceptions. The seller owns qualification and commitments; the assistant records and tracks only the next actions the seller assigns and approves.</small></p>
        </div>
      </div>
      <p className="home-service-links">Related scopes: <Link href="/services/inbound-lead-routing">inbound lead routing</Link><Link href="/services/crm-administration">CRM administration</Link><Link href="/services/meeting-coordination">meeting coordination</Link></p>
    </section>

    <section className="section home-engagement" aria-labelledby="home-engagement-heading">
      <div className="home-section-intro"><p className="eyebrow">How an engagement starts</p><h2 id="home-engagement-heading">Start with one queue your team can review.</h2><p>The current service model moves from workflow discovery and role design to candidate matching and a controlled launch.</p><CTA id="cta-home-method-consultation">Book a discovery call</CTA></div>
      <div className="home-engagement-detail"><ol className="home-engagement-steps">{engagementSteps.map(({ title, copy, Icon }) => <li key={title}><span className="home-list-icon" aria-hidden="true"><Icon /></span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        <aside className="home-client-input"><h3>What your team brings</h3><ul><li>A sample queue or recurring task</li><li>Current field rules, templates, and approved sources</li><li>Systems and the access level under consideration</li><li>A named reviewer and exception owner</li></ul></aside>
      </div>
    </section>

    <section className="section home-faq" aria-labelledby="home-faq-heading"><div className="home-section-intro"><p className="eyebrow">Common buyer questions</p><h2 id="home-faq-heading">Keep access, ownership, and reporting clear.</h2><p>Define the operating rules with the people who own the system and the sales relationship.</p></div><div>{homeFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

    <section className="home-proof" aria-label="Verified client perspectives"><div className="home-proof-intro"><p className="eyebrow">Client perspectives</p><p>Verified reviews of StealthAgents’ broader remote staffing support. These comments are not specific performance claims about this sales service.</p></div><TestimonialsRail /></section>

    <section className="section journal"><div className="section-heading"><p className="eyebrow">Field notes</p><h2>Practical guidance for better sales handoffs.</h2></div><Latest /></section>

    <section className="closing"><p className="eyebrow">A practical first conversation</p><h2>Find the sales work ready for a clear handoff.</h2><p>Bring one recurring task, its current owner, and the systems it touches. We’ll talk through the role, access, review, and next step.</p><CTA id="cta-home-closing-schedulecall">Schedule a discovery call</CTA></section>
  </main>;
}
