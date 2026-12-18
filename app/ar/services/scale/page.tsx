import Content from '../../../../content/ar/services/scale';
import metadata from '../../../../content/ar/meta.json';
const meta=metadata["services/scale"];
export function generateMetadata():import('next').Metadata{return {title:meta.title,description:meta.description,openGraph:meta.og as import('next').Metadata['openGraph'],alternates:{canonical:meta.canonical||undefined,languages:Object.fromEntries(meta.hreflang.map(x=>[x.lang,x.href]))}};}
export default function Page(){return <><Content/>{meta.jsonLd.map((item,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:item}} />)}</>;}
