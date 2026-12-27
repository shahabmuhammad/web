import { PageHero, Pills, ServiceBlock, ServiceSchema, Section, Grid, Card, Flow, Closing, Button } from '../../components/blocks';
import { aiServices, bridge } from '../../lib/services';
import { aiPath } from '../../lib/aiPages';
import { SITE } from '../../lib/seo';

const safeguards: [string, string][] = [
  ['People approve what matters', 'Sending a quote, changing a booking or updating money-related records waits for a person to approve.'],
  ['Answers from your content', 'Assistants answer from your own pages and documents, and say so when they do not know.'],
  ['Clear limits', 'Each agent can only use the tools and data it needs for its job.'],
  ['Logs and alerts', 'Every action is recorded. If something fails, your team is told.'],
  ['Tested on real examples', 'We check answers against real questions before launch and keep checking after.'],
  ['Documented and handed over', 'You get notes on how it works and training for the people who use it.'],
];

export default function PageContent(){return <>
<PageHero title="AI agents and automation" accent="that do real work." intro="We build AI assistants and agents that answer customers, follow up leads, book appointments and update your systems. They work within limits you set, and people approve the important steps.">
  <Pills label="AI services" items={[...aiServices.map(s => [`#${s.id}`, s.name] as [string, string]), ['#add-ai', 'Add AI to your product']]}/>
</PageHero>

<Section id="how-agents-work" tone="neutral" title="What an AI agent" accent="actually does." intro="An AI agent is software that can take steps for you, not just chat. Here is one example: a sales agent handling a new enquiry.">
  <Flow label="Example: how an AI sales agent handles a new enquiry" steps={[
    ['Enquiry arrives', 'From your website, email or WhatsApp, at any hour.'],
    ['Agent qualifies', 'Asks the questions you set, such as budget and timing.'],
    ['Meeting booked', 'Offers free slots and books one into your calendar.'],
    ['CRM updated', 'Creates the contact with notes from the conversation.'],
    ['Person approves', 'Your team checks the follow-up message before it is sent.'],
  ]}/>
</Section>

{aiServices.map((s, i) => <ServiceBlock key={s.id} s={s} n={i + 1} tone={i % 2 ? 'neutral' : 'white'} more={aiPath(s.id)}/>)}

<Section id="add-ai" tone="neutral" title={bridge.title} intro={bridge.text} aside={<Button>Add AI to my product</Button>}>
  <Grid min={220}>{bridge.items.map(x => <Card key={x} title={x}/>)}</Grid>
</Section>

<Section id="reliability" title="AI you can" accent="rely on." intro="AI makes mistakes. We design for that, so a wrong answer is caught before it reaches a customer.">
  <Grid min={260}>{safeguards.map(([t, d]) => <Card key={t} title={t} tone="neutral">{d}</Card>)}</Grid>
</Section>

<Closing title="Which work could AI take off your plate?" accent="Bring us the process." text="We will tell you what AI can realistically handle, what should stay with a person, and what it would take."/>
<ServiceSchema services={aiServices} url={(id) => `${SITE}${aiPath(id)}`}/>
</>; }
