import { PageHero, Section, Grid, Card, Closing, Button } from '../../components/blocks';
import { BRAND, CITY, LEAD, PARTNERS } from '../../lib/seo';

const facts: [string, string][] = [
  ['Where we are', `${CITY}, Pakistan. We work with clients online, and in person in ${CITY}.`],
  ['Who leads it', `${LEAD.name}, ${LEAD.role}, leads it with ${PARTNERS.map((p) => `${p.name}, ${p.role}`).join(', and ')}.`],
  ['The name', `One word, spelled ${BRAND.split('').join('-')}. The website is aisrtix.com.`],
];

// The engineers' own experience, not client projects.
const experience: [string, string][] = [
  ['AI that answers from your documents (RAG)', 'The assistant looks up the answer in your own files, such as manuals, policies or price lists, so people get your information instead of a guess.'],
  ['AI trained on your examples (fine-tuning)', 'When a general model is not close enough, we train it on your own examples, so it follows your wording, your format and your way of working.'],
  ['AI connected to your tools (MCP)', 'MCP servers and other tool connections let an agent look things up and take steps in the apps you already use, such as your email, calendar or CRM.'],
  ['The software around it', 'Web apps, APIs and databases, so the AI works inside a product your team can use every day.'],
];

const principles: [string, string][] = [
  ['Practical first', 'We suggest AI only where it saves real time or money, and say so when a simpler fix is better.'],
  ['Understand before building', 'We learn how your business and tools work today before proposing anything.'],
  ['Open about progress', 'A written scope, honest estimates and regular demos you can see.'],
  ['Built to hand over', 'Clean code, documentation and training, so you are never locked in.'],
];

const skills: [string, string][] = [
  ['AI agents and automation', 'Assistants, agents and workflows connected to real business tools.'],
  ['Web development', 'Web apps, SaaS products, portals, websites and integrations.'],
  ['Cloud', 'Hosting and monitoring on Azure, AWS and Google Cloud.'],
  ['7+ years of experience', 'Professional software development across AI, frontend, backend, mobile and cloud.'],
];

export default function PageContent(){return <>
<PageHero title="AI and web engineering" accent="that lasts." intro="AISRTIX builds AI agents, automation and web products for growing businesses, connects them to the tools those businesses already use, and stays to keep them running.">
  <Button/>
</PageHero>

<Section id="what-is-aisrtix" tone="neutral" title="What is" accent="AISRTIX?" intro={`${BRAND} is a software agency in ${CITY}, Pakistan. We build AI assistants, AI agents and automation for businesses, along with the web apps, websites and integrations they need to work.`}>
  <Grid min={250}>{facts.map(([t, d]) => <Card key={t} title={t}>{d}</Card>)}</Grid>
</Section>

<Section id="experience" title="The engineers" accent="behind AISRTIX." intro="Our team has hands-on experience with the technology behind useful AI, and with building the software it runs in. Here is what that means for your business.">
  <Grid min={250}>{experience.map(([t, d]) => <Card key={t} title={t} tone="neutral">{d}</Card>)}</Grid>
</Section>

<Section id="story" tone="neutral" title="Neither a traditional agency" accent="nor an AI-only shop." intro="AI is only useful when the software around it is solid: reliable connections, clean data, secure hosting and screens people can use. That is why we do both AI and web development. We can take an idea from the first conversation to production, and keep improving it after launch.">
  <div/>
</Section>

<Section id="principles" title="How we" accent="work.">
  <Grid min={250}>{principles.map(([t, d], i) => <Card key={t} title={`${String(i + 1).padStart(2, '0')} · ${t}`} tone="neutral">{d}</Card>)}</Grid>
</Section>

<Section id="skills" tone="neutral" title="What we" accent="bring.">
  <Grid min={250}>{skills.map(([t, d]) => <Card key={t} title={t}>{d}</Card>)}</Grid>
</Section>

<Closing title="Let's talk about what you need." accent="A short call is usually enough." text="We will tell you quickly whether we are the right fit."/>
</>; }
