import { PageHero, Section, Grid, Card, Closing, Button } from '../../components/blocks';
import { BRAND, CITY, LEAD, PARTNERS } from '../../lib/seo';

const facts: [string, string][] = [
  ['Where we are', `${CITY}, Pakistan. We work with clients online, and in person in ${CITY}.`],
  ['Who leads it', `${LEAD.name}, ${LEAD.role}, leads it with ${PARTNERS.map((p) => `${p.name}, ${p.role}`).join(', and ')}.`],
  ['The name', `One word, spelled ${BRAND.split('').join('-')}. The website is aisrtix.com.`],
];

// The engineers' own experience, not client projects.
const experience: [string, string][] = [
  ['AI that answers from documents (RAG)', 'They have worked on assistants that look up the answer in a company’s own documents and data, instead of guessing.'],
  ['AI trained on your own examples (fine-tuning)', 'They have built tools that let people fine-tune their own AI model, so it follows their wording, their format and their way of working.'],
  ['AI connected to everyday tools (MCP)', 'They have used MCP servers and other tool connections to let AI agents look things up and take steps in the apps a business already uses.'],
  ['The software around it', 'They have built web apps, APIs and databases, so AI can work inside a product people use every day.'],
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

<Section id="experience" title="The engineers" accent="behind AISRTIX." intro="In their careers, our engineers have worked with the technology behind useful AI and built the software it runs in. Here is what that experience covers.">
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
