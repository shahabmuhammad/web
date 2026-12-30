import Link from 'next/link';
import { PageHero, Pills, ServiceBlock, ServiceSchema, Section, Grid, Card, Flow, Faq, FaqSchema, Closing, Button, JsonLd, type Service } from './blocks';
import { aiPath, type AiPage } from '../lib/aiPages';
import { aiServices } from '../lib/services';
import { SITE, breadcrumbData } from '../lib/seo';

export default function AiServicePage({ page, service }: { page: AiPage; service: Service }) {
  const path = aiPath(page.id);
  const others = aiServices.filter((s) => s.id !== page.id).map((s): [string, string] => [aiPath(s.id), s.name]);
  return <>
    <PageHero title={page.heading} accent={page.accent} intro={page.answer}>
      <Button>{service.cta}</Button>
      <nav aria-label="Breadcrumb" style={{ fontSize: '15px' }}><Link href="/ai-solutions">AI solutions</Link> <span aria-hidden="true">/</span> {service.name}</nav>
    </PageHero>

    <Section id="how" tone="neutral" title="How it" accent="works.">
      <Flow label={page.flowLabel} steps={page.flow}/>
    </Section>

    <ServiceBlock s={{ ...service, name: 'What you get' }} tone="white"/>

    <Section id="needs" tone="neutral" title="What we need" accent="from you.">
      <Grid min={220}>{page.needs.map((x) => <Card key={x} title={x}/>)}</Grid>
    </Section>

    <Section id="simpler" title="When a simpler option" accent="will do." intro="We would rather say so now than after you have paid for it.">
      <Grid>{page.simpler.map(([t, d]) => <Card key={t} title={t} tone="neutral">{d}</Card>)}</Grid>
    </Section>

    <Section id="cost" tone="neutral" title="What it" accent="costs." intro={page.cost} aside={<Button href="/how-we-work" white>All prices and steps</Button>}>
      <div/>
    </Section>

    <Faq items={page.faq} intro="What owners usually ask about this." sources={page.sources}/>

    <Section id="other" title="Other AI" accent="services.">
      <Pills label="Other AI services" items={others}/>
    </Section>

    <Closing title="Bring us one process." accent="We will suggest a first step." text="Describe the problem in a few lines. We reply with questions or a suggested next step."/>
    <ServiceSchema services={[service]} url={() => `${SITE}${path}`}/>
    <JsonLd data={breadcrumbData([['Home', ''], ['AI solutions', '/ai-solutions'], [service.name, path]])}/>
    <FaqSchema items={page.faq}/>
  </>;
}
