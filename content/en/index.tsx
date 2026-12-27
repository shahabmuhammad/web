import Studio from '../../components/HomeStudio';
import Link from 'next/link';
import { Section, Grid, Card, Flow, Faq, FaqSchema, Closing, Button } from '../../components/blocks';
import { webServices, aiServices, bridge, homeFaq } from '../../lib/services';
import { aiPath } from '../../lib/aiPages';

const problems: [string, string, string][] = [
  ['Leads slip away', 'Enquiries arrive at night or at weekends, and by the time someone replies the customer has gone elsewhere.', 'M12 8v4l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z'],
  ['Replies take too long', 'Your team answers the same questions by email and chat every day.', 'M4 5h16v11H8l-4 4z'],
  ['Too much admin', 'Hours go into copying data, chasing follow-ups and building the same reports.', 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5'],
  ['Tools that do not talk', 'Your website, CRM, calendar and accounts each hold part of the picture.', 'M8 12h8M4 8a4 4 0 0 1 0 8M20 8a4 4 0 0 0 0 8'],
  ['An app that never got finished', 'A previous developer or an AI builder got you most of the way, and now it is stuck.', 'M4 20h16M6 16l9-9 3 3-9 9H6z'],
  ['A slow or outdated site', 'Pages load slowly on phones, rank poorly and are hard to update.', 'M3 17l6-6 4 4 8-8M15 7h6v6'],
];

const industries: [string, string][] = [
  ['E-commerce', 'An assistant that answers order and returns questions and updates the support inbox.'],
  ['Healthcare and clinics', 'Online booking with reminders, and intake forms that go straight into your system.'],
  ['Real estate', 'An agent that replies to property enquiries, qualifies buyers and books viewings into the calendar.'],
  ['Restaurants and hospitality', 'Table booking and online ordering on your site, with orders sent to the kitchen and accounts.'],
  ['Home services and trades', 'Quote requests captured from your site, jobs scheduled and customers sent updates automatically.'],
  ['Professional services', 'A client portal for documents and deadlines, and an assistant that answers from your own policies.'],
];

const steps: [string, string][] = [
  ['Discovery call', 'A short call about the problem, your tools and your goals.'],
  ['Audit or scope', 'A written plan with a fixed price for the first stage.'],
  ['First milestone', 'A small piece of working software you can try.'],
  ['Build and demo', 'Regular demos, so you always see progress.'],
  ['Launch and handover', 'Documentation and training for your team.'],
  ['Ongoing support', 'Updates, monitoring and improvements, if you want them.'],
];

const why: [string, string][] = [
  ['It keeps working', 'We add error handling, alerts and monitoring, so a failed step is noticed and fixed, not discovered weeks later.'],
  ['It fits your tools', 'We connect to the CRM, calendar, payments and apps you already use, instead of asking you to switch.'],
  ['You can run it without us', 'You get the code, documentation and training. Work happens in your repository from day one.'],
  ['We stay after launch', 'The same team that built it can look after updates, fixes and new features each month.'],
];

export default function PageContent(){return <>
<Studio/>

<Section id="problems" tone="neutral" title="Problems we" accent="solve." intro="Owners usually come to us with one of these.">
  <Grid>{problems.map(([t, d, icon]) => <Card key={t} title={t} icon={icon}>{d}</Card>)}</Grid>
</Section>

<Section id="web" title="Web" accent="development." intro="New products, connected tools, and projects that need finishing." aside={<Button href="/services" white>All web services</Button>}>
  <Grid min={260}>{webServices.map(s => <Card key={s.id} title={s.name} tone="neutral" href={`/services#${s.id}`} link="See what is included">{s.outcome}</Card>)}</Grid>
</Section>

<Section id="ai" tone="neutral" title="Agentic AI and" accent="automation." intro="An AI agent is software that can take steps for you, such as replying, booking or updating a record. Ours work within limits you set, and people approve the important actions." aside={<Button href="/ai-solutions" white>All AI services</Button>}>
  <Flow label="Example: how an AI sales agent handles a new enquiry" steps={[
    ['Enquiry arrives', 'From your website, email or WhatsApp.'],
    ['Agent qualifies', 'Asks the questions you set.'],
    ['Meeting booked', 'Straight into your calendar.'],
    ['CRM updated', 'Contact and notes saved.'],
    ['Person approves', 'Your team checks the follow-up before it goes.'],
  ]}/>
  <Grid min={260}>{aiServices.map(s => <Card key={s.id} title={s.name} href={aiPath(s.id)} link="See what is included">{s.outcome}</Card>)}</Grid>
</Section>

<Section id="add-ai" title={bridge.title} intro={bridge.text} aside={<Button>Add AI to my product</Button>}>
  <Grid min={220}>{bridge.items.map(x => <Card key={x} title={x} tone="neutral" />)}</Grid>
</Section>

<Section id="process" tone="neutral" title="How we" accent="work." intro="Small steps, a fixed plan and working software early." aside={<Button href="/how-we-work" white>Our process in detail</Button>}>
  <Flow label="How a project runs" steps={steps}/>
</Section>

<Section id="why" title="Why owners" accent="work with us.">
  <Grid min={250}>{why.map(([t, d]) => <Card key={t} title={t} tone="neutral">{d}</Card>)}</Grid>
</Section>

<Section id="industries" tone="neutral" title="What we can build" accent="for your industry." intro="A few examples. Requirements such as data rules are agreed with you on each project.">
  <Grid>{industries.map(([t, d]) => <Card key={t} title={t}>{d}</Card>)}</Grid>
</Section>

<Faq items={homeFaq}/>
<FaqSchema items={homeFaq}/>

<Closing title="Tell us what is slowing you down." accent="We will suggest a first step." text="Describe the problem in a few lines. We reply with questions or a suggested next step, and we tell you honestly if a simpler option will do.">
  <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px'}} className="dc-row">
    <Button/>
    <Link className="btn btn-white" href="/work">See our work</Link>
  </div>
</Closing>
</>; }
