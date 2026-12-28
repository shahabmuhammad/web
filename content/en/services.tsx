import Link from 'next/link';
import { PageHero, Pills, ServiceBlock, ServiceSchema, Section, Grid, Card, Closing, Button } from '../../components/blocks';
import { webServices, aiServices, bridge } from '../../lib/services';
import { aiPath } from '../../lib/aiPages';
import { SITE } from '../../lib/seo';

export default function PageContent(){return <>
<PageHero title="AI and web development that connects" accent="to your business." intro="We build AI agents and automation, custom web apps, SaaS products and websites, connect them to the tools you already use, and fix or finish projects that stalled.">
  <Pills label="Services" items={[['#ai', 'AI agents and automation'], ['#add-ai', 'Add AI to your product'], ...webServices.map(s => [`#${s.id}`, s.name] as [string, string])]}/>
</PageHero>

<Section id="ai" title="AI agents and" accent="automation." intro="Assistants and agents that answer customers, follow up leads and update your systems, with people approving the important steps." aside={<Button href="/ai-solutions" white>See AI services</Button>}>
  <Grid min={260}>{aiServices.map(s => <Card key={s.id} title={s.name} tone="neutral" href={aiPath(s.id)} link="See what is included">{s.outcome}</Card>)}</Grid>
</Section>

<Section id="add-ai" tone="neutral" title={bridge.title} intro={bridge.text} aside={<Button>Add AI to my product</Button>}>
  <Grid min={220}>{bridge.items.map(x => <Card key={x} title={x}/>)}</Grid>
</Section>

{webServices.map((s, i) => <ServiceBlock key={s.id} s={s} n={i + 1} tone={i % 2 ? 'neutral' : 'white'}/>)}

<Section id="also" title="Also on" accent="request." intro="We also build mobile apps that share data with your web platform, and set up cloud hosting on Azure, AWS or Google Cloud. Ask us if your project needs them.">
  <p style={{margin: 0}}><Link href="/contact" style={{fontWeight: 600}}>Ask about mobile or cloud work ↗</Link></p>
</Section>

<Closing title="Not sure which one you need?" accent="Describe the problem." text="We will recommend an approach, and tell you honestly if a simpler one will do."/>
<ServiceSchema services={aiServices} url={(id) => `${SITE}${aiPath(id)}`}/>
<ServiceSchema services={webServices} url="https://aisrtix.com/services"/>
</>; }
