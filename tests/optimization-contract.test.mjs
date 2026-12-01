import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');

test('approved contextual photography is mapped with provenance without changing article thumbnail logic', () => {
  const mapping = read('lib/site-imagery.ts');
  const site = read('lib/site.ts');
  const serviceIndex = read('app/services/page.tsx');
  const serviceDetail = read('app/services/[slug]/page.tsx');
  const blog = read('app/blog/page.tsx');
  const research = read('app/research/page.tsx');
  const serviceFiles = [
    'prospect-research.webp',
    'crm-workflow.webp',
    'remote-meeting.webp',
    'follow-up-call.webp',
    'pipeline-review.webp',
    'sales-enablement.webp',
    'collaboration.webp',
    'home-method-team.webp'
  ];

  for (const file of serviceFiles) {
    assert.match(mapping, new RegExp(file.replace('.', '\\.')));
    assert.ok(statSync(join(root, 'public/images/inside-sales', file)).size > 50_000, `${file} should contain a production image`);
  }
  assert.match(site, /heroImage:\s*'\/optimization\/home\.webp'/);
  const licensedAssets = [
    ...JSON.parse(read('public/optimization/sources.json')),
    ...JSON.parse(read('public/optimization/standards-sources.json')),
  ];
  for (const asset of licensedAssets) {
    assert.match(asset.source, /^https:\/\/www\.pexels\.com\/photo\//);
    assert.match(asset.license, /^https:\/\/www\.pexels\.com\/license\//);
    assert.ok(statSync(join(root, 'public', asset.file.replace(/^\//, ''))).size > 50_000, `${asset.file} should contain a documented production photo`);
  }
  for (const file of ['/optimization/services.webp', '/optimization/blog.webp', '/optimization/research.webp']) {
    assert.ok(mapping.includes(file), `${file} should be mapped to its page context`);
  }
  assert.doesNotMatch(serviceIndex, /<TopicVisual/);
  assert.doesNotMatch(serviceDetail, /<TopicVisual/);
  assert.match(blog, /post\.thumbnail[\s\S]*<TopicVisual compact/);
  assert.match(research, /post\.thumbnail[\s\S]*<TopicVisual compact/);
});

test('every service keeps the structured operating depth while using a route-specific image', () => {
  const serviceDetail = read('app/services/[slug]/page.tsx');
  for (const field of ['audience', 'problem', 'inputs', 'tasks', 'workflow', 'deliverables', 'boundaries', 'qualityControls', 'scenarios', 'faq', 'related']) {
    assert.match(serviceDetail, new RegExp(`service\\.${field}`), `missing service.${field}`);
  }
  assert.match(serviceDetail, /serviceImagery\[service\.slug\]/);
  assert.match(serviceDetail, /not a performance chart or measured result/);
});

test('services index keeps the hero CTA and shared role jump target', () => {
  const page = read('app/services/page.tsx');
  const css = read('app/services/services.module.css');
  assert.match(page, /href="#full-offering"/);
  assert.match(page, /id="full-offering"/);
  assert.match(page, /site\.services\.map\(service/);
  assert.match(css, /\.heroTitle\s*\{[^}]*font-size:\s*clamp\(/);
  assert.match(page, /className=\{styles\.primaryLink\} href="\/contact-us"/);
});

test('services index builds a cohesive browse-to-decision-to-consultation page', () => {
  const page = read('app/services/page.tsx');
  const css = read('app/services/services.module.css');
  for (const section of ['heroGrid', 'roleGrid', 'boundaryGrid', 'workflowSteps', 'managedGrid', 'faqInner', 'closingInner']) {
    assert.match(page, new RegExp(`styles\\.${section}`), `services index is missing ${section}`);
  }
  assert.match(page, /const assistantTasks = \[/);
  assert.match(page, /CRM cleanup/);
  assert.match(page, /Meeting coordination/);
  assert.match(page, /Follow-up tracking/);
  assert.match(page, /const salesDecisions = \[/);
  assert.match(page, /const workflowSteps: \[string, string\]\[\] = \[/);
  assert.match(page, /href="\/contact-us">Plan a consultation/);
  assert.match(css, /\.shell\s*\{[^}]*width:\s*min\(1440px,\s*100%\)[^}]*padding-inline:\s*clamp\(/);
  assert.match(css, /\.roleGrid\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media \(max-width: 1100px\)[\s\S]*\.roleGrid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media \(max-width: 600px\)[\s\S]*\.roleGrid,[\s\S]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
});

test('services index keeps eight responsive image crops and detail routes untouched', () => {
  const page = read('app/services/page.tsx');
  const detail = read('app/services/[slug]/page.tsx');
  const css = read('app/services/services.module.css');
  assert.match(page, /className=\{styles\.roleImageFrame\}/);
  assert.match(page, /className=\{styles\.roleImage\}/);
  assert.match(page, /site\.services\.map\(service/);
  assert.match(page, /href=\{`\/services\/\$\{service\.slug\}`\}/);
  assert.match(page, /<h3>\{service\.name\}<\/h3>/);
  assert.match(page, /<p>\{service\.short\}<\/p>/);
  assert.match(page, /Explore the role/);
  assert.match(page, /service\.slug === 'inbound-lead-routing' \? 'center 72%'/);
  assert.match(css, /\.roleImageFrame\s*\{[^}]*width:\s*min\(100%,\s*18rem\)[^}]*aspect-ratio:\s*3 \/ 2/);
  assert.match(css, /\.roleImage\s*\{[^}]*width:\s*100%[^}]*height:\s*100%[^}]*object-fit:\s*cover/);
  assert.doesNotMatch(detail, /styles\.roleImage|service-card-image/);
});

test('homepage first fold keeps the primary CTA before imagery with natural responsive sizing', () => {
  const marketing = read('components/Marketing.tsx');
  const css = read('app/globals.css');
  const heroStart = marketing.indexOf('<section className="hero"');
  const cta = marketing.indexOf('cta-home-hero-bookcall', heroStart);
  const visual = marketing.indexOf('className="hero-visual"', heroStart);

  assert.ok(heroStart >= 0 && cta > heroStart && visual > cta, 'CTA must precede the visual in source and focus order');
  assert.match(css, /\.home \.hero\{[^}]*min-height:0;height:auto/);
  assert.doesNotMatch(css, /\.home \.hero\{[^}]*min-height:calc\(100(?:s|l)?vh/);
  assert.match(css, /@media\(max-width:600px\)[\s\S]*\.home \.hero-actions \.button\{width:100%\}/);
  assert.doesNotMatch(marketing, /className="method-art"/);
});

test('homepage hero and workflow overview stay centered without scaling the page', () => {
  const css = read('app/globals.css');
  const layout = read('app/layout.tsx');
  const marketing = read('components/Marketing.tsx');
  assert.match(css, /\.home \.hero-copy\{[^}]*justify-self:center;text-align:left/);
  assert.match(css, /\.design-signal \.hero-visual\{[^}]*aspect-ratio:3\/2/);
  assert.match(css, /\.design-signal \.signal-strip\{[^}]*justify-items:center/);
  assert.match(marketing, /className="signal-strip"/);
  assert.match(marketing, /className="home-audience"/);
  assert.doesNotMatch(css, /(?:^|[;{])\s*zoom\s*:/i, 'native browser zoom must not be overridden');
  assert.doesNotMatch(layout, /maximum-scale|user-scalable\s*=\s*["']?no/i, 'the viewport must remain user-zoomable');
});

test('homepage links published services and makes the inbound handoff concrete', () => {
  const marketing = read('components/Marketing.tsx');
  const site = read('lib/site.ts');
  const cssForHome = read('app/globals.css');
  const sources = JSON.parse(read('public/optimization/sources.json'));
  for (const section of ['home-audience', 'home-services', 'home-example', 'home-engagement', 'home-faq', 'home-proof']) {
    assert.match(marketing, new RegExp(`className="[^"]*${section}`), `homepage is missing ${section}`);
  }
  for (const slug of ['inbound-lead-routing', 'prospect-research', 'crm-administration', 'sales-follow-up', 'meeting-coordination', 'pipeline-reporting']) {
    assert.match(marketing, new RegExp(slug));
  }
  assert.match(marketing, /href=\{`\/services\/\$\{service\.slug\}`\}/);
  assert.match(marketing, /Request a discovery call/);
  assert.match(marketing, /href="\/services">Explore services/);
  assert.match(marketing, /Fictional data/);
  assert.match(marketing, /Territory was missing/);
  assert.match(marketing, /approved acknowledgment/);
  assert.match(marketing, /seller owns qualification/);
  assert.match(marketing, /Sales operations resolves routing exceptions/);
  assert.match(marketing, /CRM access/);
  assert.match(marketing, /Who owns the lead/);
  assert.match(marketing, /What reporting can the assistant provide/);
  assert.match(marketing, /not specific performance claims about this sales service/);
  assert.match(cssForHome, /\.home-example-layout\{display:grid/);
  assert.match(cssForHome, /\.home-proof \.testimonials-rail\{display:flex/);
  assert.match(site, /heroImage:\s*'\/optimization\/home\.webp'/);
  assert.ok(sources.some((asset) => asset.file === '/optimization/home.webp' && asset.photograph === true && asset.license));
  assert.ok(statSync(join(root, 'public/optimization/home.webp')).size > 50_000);
});

test('homepage discovery and service CTAs preserve the current contact and booking flow', () => {
  const marketing = read('components/Marketing.tsx');
  const leadForm = read('components/LeadForm.tsx');
  const thankYou = read('app/thank-you/page.tsx');
  assert.match(marketing, /const CTA = .*href="\/contact-us"/);
  assert.match(marketing, /<CTA id="cta-home-hero-bookcall">Request a discovery call<\/CTA>/);
  assert.match(marketing, /href="\/services">Explore services<\/Link>/);
  assert.match(leadForm, /router\.push\('\/thank-you'\)/);
  assert.match(thankYou, /https:\/\/go\.oncehub\.com\/StealthAgentsTeam/);
});

test('engagement steps identify client inputs and first-handoff review', () => {
  const marketing = read('components/Marketing.tsx');
  assert.match(marketing, /Map the workflow/);
  assert.match(marketing, /Set the role boundary/);
  assert.match(marketing, /Match the support/);
  assert.match(marketing, /Review the first handoffs/);
  assert.match(marketing, /What your team brings/);
  assert.match(marketing, /A sample queue or recurring task/);
  assert.match(marketing, /A named reviewer and exception owner/);
});

test('blog and research indexes include every published family and expose working search and topic filters', () => {
  const blog = read('app/blog/page.tsx');
  const research = read('app/research/page.tsx');
  const filters = read('components/ResourceFilters.tsx');
  for (const [source, archiveName, collectionName] of [[blog, 'archivedBlogPosts', 'blogPosts'], [research, 'archivedResearchPosts', 'researchPosts']]) {
    assert.match(source, new RegExp(`const ${archiveName}`));
    assert.match(source, /october12(?:Blog|Research)\.map/);
    assert.match(source, /october13(?:Blog|Research)\.map/);
    assert.ok(source.includes(`...${archiveName}`));
    assert.ok(source.includes(`...${collectionName}`));
    assert.match(source, /data-resource-card/);
    assert.match(source, /data-topic=/);
    assert.match(source, /data-search=/);
  }
  assert.match(filters, /role="search"/);
  assert.match(filters, /type="search"/);
  assert.match(filters, /<select/);
  assert.match(filters, /filterResources\(targetId, query, topic\)/);
  assert.match(filters, /aria-live="polite"/);
});

test('blog and research detail headers use a restrained responsive editorial scale', () => {
  const css = read('app/globals.css');
  assert.match(css, /\.page-hero:has\(\+ \.content-wrap\.article-layout\) h1\{[^}]*font-size:clamp\(2\.75rem,5\.15vw,4\.25rem\)/);
  assert.match(css, /\.page-hero:has\(\+ \.content-wrap\.article-layout\) \.article-thumbnail\{[^}]*border-radius:0/);
  assert.match(css, /@media\(max-width:600px\)\{\.page-hero:has\(\+ \.content-wrap\.article-layout\)[\s\S]*font-size:clamp\(2\.35rem,10vw,3\.15rem\)/);
});

test('contact context precedes the form on desktop and mobile', () => {
  const css = read('app/contact-us/contact.css');
  const page = read('app/contact-us/page.tsx');
  assert.ok(page.indexOf('className="contact-intro"') < page.indexOf('className="contact-form-card"'), 'mobile source order must put context before the form');
  assert.match(css, /\.contact-first-fold\{grid-template-columns:minmax\(0,\.9fr\) minmax\(0,1\.1fr\)/);
  assert.match(css, /\.contact-intro\{grid-column:1;grid-row:1\}\.contact-form-card\{grid-column:2;grid-row:1\}/);
  assert.match(css, /@media\(max-width:1000px\)\{\.contact-first-fold\{grid-template-columns:1fr\}[\s\S]*\.contact-intro,.contact-form-card\{grid-column:1;grid-row:auto\}\.contact-form-card\{order:0\}\.contact-intro\{order:0\}/);
});
