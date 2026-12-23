import { PageHero, Section, Closing, Button } from '../../components/blocks';

const projects: [string, string][] = [
  ['Water Me Right', '/images/project-water-me-right.jpg'],
  ['StatClash', '/images/project-statclash.jpg'],
];

export default function PageContent(){return <>
<PageHero title="Selected" accent="work." intro="A few of the products we have built. Ask us for examples close to your project, and we will walk you through similar work on a call."/>

<Section id="projects" title="Recent" accent="projects.">
  <ul style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: '24px'}} className="dc-grid">
    {projects.map(([name, src]) => <li key={name} style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
      <img src={src} alt={`${name} project screenshot`} style={{width: '100%', aspectRatio: '1.6', objectFit: 'cover', borderRadius: '24px'}} loading="lazy"/>
      <h3 style={{margin: 0, fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em'}}>{name}</h3>
    </li>)}
  </ul>
  <div><Button>Ask for similar examples</Button></div>
</Section>

<Closing title="Your project could be next." accent="Tell us what you need." text="A new build, a project to fix or finish, or work you want AI to take over."/>
</>; }
