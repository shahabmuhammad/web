import Content from '../../content/en/index';
import metadata from '../../content/en/meta.json';
const meta=metadata["index"];
// Proves to Google Search Console that the agency owns this site. Keep it, or Google ends the access.
const GOOGLE_CHECK='S51qDFbEQYRtG6olhoaamkAc6mp8vyOcuVekBpJ_Jg8';
export function generateMetadata():import('next').Metadata{return {title:meta.title,description:meta.description,openGraph:meta.og as import('next').Metadata['openGraph'],verification:{google:GOOGLE_CHECK},alternates:{canonical:meta.canonical||undefined,languages:Object.fromEntries(meta.hreflang.map(x=>[x.lang,x.href]))}};}
export default function Page(){return <><Content/>{meta.jsonLd.map((item,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:item}} />)}</>;}
