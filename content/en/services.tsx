import Link from 'next/link';
import { PageHero, Pills, ServiceBlock, ServiceSchema, Section, Grid, Card, Closing, Button } from '../../components/blocks';
import { webServices, bridge } from '../../lib/services';

export default function PageContent(){return <>
<PageHero title="Web development that connects" accent="to your business." intro="We build custom web apps, SaaS products and websites, connect them to the tools you already use, and fix or finish projects that stalled.">
  <Pills label="Web services" items={[...webServices.map(s => [`#${s.id}`, s.name] as [string, string]), ['#add-ai', 'Add AI to your product']]}/>
</PageHero>

{webServices.map((s, i) => <ServiceBlock key={s.id} s={s} n={i + 1} tone={i % 2 ? 'neutral' : 'white'}/>)}

<Section id="add-ai" tone="neutral" title={bridge.title} intro={bridge.text} aside={<Button href="/ai-solutions" white>See AI services</Button>}>
  <Grid min={220}>{bridge.items.map(x => <Card key={x} title={x}/>)}</Grid>
</Section>

<Section id="also" title="Also on" accent="request." intro="We also build mobile apps that share data with your web platform, and set up cloud hosting on Azure, AWS or Google Cloud. Ask us if your project needs them.">
  <p style={{margin: 0}}><Link href="/contact" style={{fontWeight: 600}}>Ask about mobile or cloud work ↗</Link></p>
</Section>

<Closing title="Not sure which one you need?" accent="Describe the problem." text="We will recommend an approach, and tell you honestly if a simpler one will do."/>
<ServiceSchema services={webServices} url="https://aisrtix.com/services"/>
</>; }
